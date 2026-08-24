import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  Search, 
  Filter, 
  Lock, 
  Activity, 
  TrendingUp, 
  Server, 
  Scan, 
  DollarSign,
  QrCode,
  ArrowRight,
  Eye,
  Check,
  X,
  ShieldCheck,
  ClipboardList,
  Download,
  FileDown,
  Sparkles,
  Printer,
  CheckSquare,
  Square,
  Layers,
  Award,
  CalendarCheck
} from 'lucide-react';
import { ApplicationRecord, UserRole, Language, AuditLogEntry } from '../types';
import { translations } from '../locales/translations';
import { AuditLog } from './AuditLog';
import { BorderRadarPanel } from './BorderRadarPanel';
import { BiometricVerificationModal } from './BiometricVerificationModal';
import { AdminSummaryCharts } from './AdminSummaryCharts';
import { BorderDutyAssignment } from './BorderDutyAssignment';
import { exportOfficialDgmReport } from '../utils/exportPdfReport';
import { soundManager } from '../utils/audioAlerts';

interface AdminDashboardProps {
  applications: ApplicationRecord[];
  onUpdateApplicationStatus: (id: string, newStatus: ApplicationRecord['status'], notes?: string) => void;
  currentRole: UserRole;
  currentLang: Language;
  auditLogs?: AuditLogEntry[];
  onAddAuditLog?: (newLog: AuditLogEntry) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  applications,
  onUpdateApplicationStatus,
  currentRole,
  currentLang,
  auditLogs = [],
  onAddAuditLog
}) => {
  const [activeTab, setActiveTab] = useState<'applications' | 'border_feed' | 'security_logs' | 'duty_assignment'>('applications');
  const [searchFilter, setSearchFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(null);
  const [officerNote, setOfficerNote] = useState('');
  const [isBiometricModalOpen, setIsBiometricModalOpen] = useState(false);
  const [biometricTargetApp, setBiometricTargetApp] = useState<ApplicationRecord | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [exportedPdfName, setExportedPdfName] = useState<string | null>(null);

  // Bulk Approval & Batch Processing State
  const [selectedAppIds, setSelectedAppIds] = useState<string[]>([]);
  const [bulkActionModal, setBulkActionModal] = useState<{
    isOpen: boolean;
    type: 'APPROVE' | 'REQUEST_INFO' | 'REJECT' | 'DIGITAL_STAMP';
  }>({ isOpen: false, type: 'APPROVE' });
  const [bulkOfficerNote, setBulkOfficerNote] = useState('');
  const [isProcessingBulk, setIsProcessingBulk] = useState(false);
  const [bulkSuccessMessage, setBulkSuccessMessage] = useState<string | null>(null);

  const t = translations[currentLang];

  // Helper to generate pseudorandom SHA-256 style hash
  const generateAuditHash = (prefix: string) => {
    const chars = '0123456789abcdef';
    let hash = '';
    for (let i = 0; i < 64; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return `sha256:${hash}`;
  };

  const logAdministrativeAction = (
    actionType: AuditLogEntry['actionType'],
    targetApp: ApplicationRecord,
    note: string,
    severity: AuditLogEntry['severity']
  ) => {
    if (!onAddAuditLog) return;

    const newLog: AuditLogEntry = {
      id: `AUD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
      officerId: currentRole === 'Super Administrator' ? 'OFF-HQ-001' : 'OFF-KIN-042',
      officerName: currentRole === 'Super Administrator' ? 'Admin Central DGM' : `Officier Opérationnel (${currentRole})`,
      officerRole: currentRole,
      actionType: actionType,
      targetDossierRef: targetApp.referenceNumber,
      targetApplicant: targetApp.applicantName,
      details: note,
      station: 'Kinshasa N\'Djili — Poste Instruction 03',
      ipAddress: '10.0.4.42 (DGM-SECURE-LAN)',
      integrityHash: generateAuditHash(targetApp.referenceNumber),
      severity: severity
    };

    onAddAuditLog(newLog);
  };

  // Stats
  const totalApps = applications.length;
  const pendingApps = applications.filter(a => a.status === 'Submitted' || a.status === 'Under Review' || a.status === 'Security Clearance').length;
  const approvedApps = applications.filter(a => a.status === 'Approved' || a.status === 'Completed').length;
  const revenueTotal = applications.reduce((acc, curr) => acc + (curr.amountPaid || 0), 0);

  const filteredApps = applications.filter(a => {
    const matchesSearch = 
      a.applicantName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      a.referenceNumber.toLowerCase().includes(searchFilter.toLowerCase()) ||
      a.passportNumber.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (app: ApplicationRecord) => {
    const note = officerNote || 'Dossier approuvé après vérification des antécédents et authenticité biométrique conforme OACI 9303.';
    onUpdateApplicationStatus(app.id, 'Approved', note);
    logAdministrativeAction('APPROVE_VISA', app, note, 'success');
    soundManager.playApprovalSuccess();
    setSelectedApp(null);
    setOfficerNote('');
  };

  const handleReject = (app: ApplicationRecord) => {
    const note = officerNote || 'Dossier rejeté pour non-conformité aux critères d’admission et exigences migratoires.';
    onUpdateApplicationStatus(app.id, 'Rejected', note);
    logAdministrativeAction('REJECT_DOSSIER', app, note, 'warning');
    soundManager.playSoftClick();
    setSelectedApp(null);
    setOfficerNote('');
  };

  const handleRequestInfo = (app: ApplicationRecord) => {
    const note = officerNote || 'Complément requis : Veuillez téléverser une copie lisible de votre réservation hôtelière ou justificatif d’hébergement certifié.';
    onUpdateApplicationStatus(app.id, 'Additional Information Required', note);
    logAdministrativeAction('REQUEST_INFO', app, note, 'warning');
    soundManager.playSoftClick();
    setSelectedApp(null);
    setOfficerNote('');
  };

  // Bulk Selection Handlers
  const handleToggleSelectApp = (appId: string) => {
    soundManager.playSoftClick();
    setSelectedAppIds(prev => 
      prev.includes(appId) ? prev.filter(id => id !== appId) : [...prev, appId]
    );
  };

  const handleToggleSelectAll = () => {
    soundManager.playSoftClick();
    if (selectedAppIds.length === filteredApps.length) {
      setSelectedAppIds([]);
    } else {
      setSelectedAppIds(filteredApps.map(a => a.id));
    }
  };

  // Execute Bulk Action across all selected applications
  const handleExecuteBulkAction = () => {
    if (selectedAppIds.length === 0) return;
    setIsProcessingBulk(true);

    const selectedList = applications.filter(a => selectedAppIds.includes(a.id));
    const targetStatus: ApplicationRecord['status'] = 
      bulkActionModal.type === 'APPROVE' || bulkActionModal.type === 'DIGITAL_STAMP' 
        ? 'Approved' 
        : bulkActionModal.type === 'REQUEST_INFO' 
        ? 'Additional Information Required' 
        : 'Rejected';

    const defaultNote = 
      bulkActionModal.type === 'APPROVE' 
        ? 'Approbation groupée officielle : Tous les contrôles de sécurité et authenticité OACI 9303 validés avec succès.'
        : bulkActionModal.type === 'DIGITAL_STAMP'
        ? 'Sceau numérique et signature cryptographique DGM apposés en lot par l’Officier Principal.'
        : bulkActionModal.type === 'REQUEST_INFO'
        ? 'Demande groupée de pièces complémentaires : Veuillez téléverser vos justificatifs de séjour à jour.'
        : 'Rejet groupé : Dossiers non conformes aux conditions d’admission sur le territoire de la RDC.';

    const finalNote = bulkOfficerNote.trim() || defaultNote;

    setTimeout(() => {
      selectedList.forEach(app => {
        onUpdateApplicationStatus(app.id, targetStatus, finalNote);
        logAdministrativeAction(
          bulkActionModal.type === 'APPROVE' || bulkActionModal.type === 'DIGITAL_STAMP' 
            ? 'BULK_APPROVE_VISA' 
            : bulkActionModal.type === 'REQUEST_INFO' 
            ? 'BULK_REQUEST_INFO' 
            : 'BULK_REJECT_DOSSIER',
          app,
          `[ACTION GROUPÉE (${selectedList.length} dossiers)] ${finalNote}`,
          bulkActionModal.type === 'REJECT' ? 'warning' : 'success'
        );
      });

      setIsProcessingBulk(false);
      setBulkActionModal({ isOpen: false, type: 'APPROVE' });
      const count = selectedAppIds.length;
      setSelectedAppIds([]);
      setBulkOfficerNote('');

      const actionLabel = 
        bulkActionModal.type === 'APPROVE' 
          ? 'approuvés' 
          : bulkActionModal.type === 'DIGITAL_STAMP'
          ? 'scellés numériquement'
          : bulkActionModal.type === 'REQUEST_INFO'
          ? 'notifiés pour compléments'
          : 'rejetés';

      setBulkSuccessMessage(`${count} dossiers ont été ${actionLabel} avec succès et enregistrés au registre d'audit.`);
      soundManager.playApprovalSuccess();

      setTimeout(() => {
        setBulkSuccessMessage(null);
      }, 7000);
    }, 1000);
  };

  // Handle PDF Generation & Export
  const handleExportPdf = () => {
    setIsExportingPdf(true);
    setTimeout(() => {
      try {
        const fileName = exportOfficialDgmReport({
          applications,
          auditLogs,
          currentRole,
          currentLang,
          dateRange: 'Aujourd’hui (24 Heures — Flux Live)',
          officerStation: 'Kinshasa N’Djili — Poste de Commandement Central DGM'
        });
        setExportedPdfName(fileName);
        setTimeout(() => setExportedPdfName(null), 7000);
      } catch (err) {
        console.error('PDF Export Error:', err);
      } finally {
        setIsExportingPdf(false);
      }
    }, 400);
  };

  // Mock live command feed
  const liveEvents = [
    { time: '12:44:02', loc: "Kinshasa FIH", msg: "Passager AF-821 : Contrôle Biométrique E-Gate 02 validé (Match ICAO 99.8%)", type: 'ok' },
    { time: '12:42:15', loc: "Kasumbalesa", msg: "Camion ZM-8812 : Fret vérifié & Déclaration douanière conforme", type: 'ok' },
    { time: '12:39:50', loc: "Goma GOM", msg: "Voyageur RW-1029 : E-Visa Tourisme scanné & Autorisation d'entrée accordée", type: 'ok' },
    { time: '12:35:10', loc: "Beach Ngobila", msg: "Navette Brazzaville : 48 passagers enregistrés au terminal biométrique", type: 'ok' },
    { time: '12:28:44', loc: "Kinshasa FIH", msg: "Passeport signalé altéré : Escorte officier poste secondaire pour vérification approfondie", type: 'warn' }
  ];

  return (
    <section id="admin" className="py-12 bg-slate-50 border-b border-slate-200 relative text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Header with Official Badge & PDF Export Action */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-mono-code font-bold uppercase">
              <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>CENTRE DE COMMANDEMENT DGM & BACK-OFFICE SÉCURISÉ</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002147]">
              Tableau de Bord des Opérations Migratoires
            </h2>
            <p className="text-xs text-slate-600">
              Session active sous le rôle : <strong className="text-[#002147] uppercase font-mono-code font-bold">{currentRole}</strong> • Chiffrement Zero-Trust AES-256
            </p>
          </div>

          {/* Quick Metrics & Official PDF Export Button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-200 text-right">
              <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Recettes Trésor</span>
              <span className="text-sm font-bold text-emerald-700 font-mono-code">${revenueTotal.toLocaleString()} USD</span>
            </div>
            
            <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-200 text-right">
              <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Dossiers en attente</span>
              <span className="text-sm font-bold text-[#856404] font-mono-code">{pendingApps}</span>
            </div>

            {/* Official PDF Export Button */}
            <button
              onClick={handleExportPdf}
              disabled={isExportingPdf}
              className="px-4 py-2.5 bg-[#002147] hover:bg-[#003366] disabled:opacity-50 text-white font-mono-code font-bold text-xs rounded-lg shadow-sm border border-[#D4AF37]/40 flex items-center gap-2 transition cursor-pointer"
              title="Exporter les journaux d'audit et les statistiques de sécurité frontalière au format PDF officiel"
            >
              <FileDown className={`w-4 h-4 text-[#D4AF37] ${isExportingPdf ? 'animate-bounce' : ''}`} />
              <span>{isExportingPdf ? 'Génération PDF...' : 'Archiver Rapport PDF (DGM)'}</span>
            </button>
          </div>
        </div>

        {/* PDF Export Success Notification Toast */}
        {exportedPdfName && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center justify-between text-xs text-emerald-950 font-mono-code animate-fadeIn shadow-xs">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <strong>Rapport d'Audit & Sécurité Frontalière Archivé avec Succès :</strong>
                <span className="block text-emerald-800 text-[11px] mt-0.5">{exportedPdfName} (Certifié SHA-256 & Conforme OACI)</span>
              </div>
            </div>
            <button onClick={() => setExportedPdfName(null)} className="text-emerald-700 hover:text-emerald-950 p-1">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Bulk Action Success Notification Toast */}
        {bulkSuccessMessage && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-300 rounded-xl flex items-center justify-between text-xs text-blue-950 font-mono-code animate-fadeIn shadow-xs">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
              <div>
                <strong>Opération Groupée Exécutée avec Succès :</strong>
                <span className="block text-blue-800 text-[11px] mt-0.5">{bulkSuccessMessage}</span>
              </div>
            </div>
            <button onClick={() => setBulkSuccessMessage(null)} className="text-blue-700 hover:text-blue-950 p-1">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 1. MINI SUMMARY WIDGET WITH CHARTS AT THE TOP OF THE ADMIN DASHBOARD */}
        <AdminSummaryCharts applications={applications} currentLang={currentLang} />

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-6">
          <button
            onClick={() => setActiveTab('applications')}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold font-mono-code transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'applications'
                ? 'bg-[#002147] text-white shadow-xs'
                : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Gestion des Dossiers & E-Visas ({applications.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('border_feed')}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold font-mono-code transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'border_feed'
                ? 'bg-[#002147] text-white shadow-xs'
                : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <Activity className="w-4 h-4 text-emerald-600" />
            <span>Flux Direct des Frontières (Live Radar)</span>
          </button>

          <button
            onClick={() => setActiveTab('duty_assignment')}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold font-mono-code transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'duty_assignment'
                ? 'bg-[#002147] text-white shadow-xs'
                : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <CalendarCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>Affectations & Rotation Frontalière (Duty Assignment)</span>
          </button>

          <button
            onClick={() => setActiveTab('security_logs')}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold font-mono-code transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'security_logs'
                ? 'bg-[#002147] text-white shadow-xs'
                : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <Lock className="w-4 h-4 text-[#856404]" />
            <span>Journaux d'Audit & Conformité Zero Trust ({auditLogs.length})</span>
          </button>
        </div>

        {/* TAB 1: APPLICATIONS WORKFLOW WITH BULK APPROVAL */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            
            {/* Search & Filters & Bulk Selection Stats */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filtrer par nom, passeport, référence..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-slate-400 shrink-0" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="p-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-[#002147]"
                  >
                    <option value="All">Tous les statuts</option>
                    <option value="Submitted">Soumis (Submitted)</option>
                    <option value="Under Review">En cours (Under Review)</option>
                    <option value="Security Clearance">Sécurité (Security Clearance)</option>
                    <option value="Approved">Approuvé (Approved)</option>
                    <option value="Rejected">Rejeté (Rejected)</option>
                  </select>
                </div>

                {selectedAppIds.length > 0 && (
                  <button
                    onClick={() => setSelectedAppIds([])}
                    className="text-xs text-slate-500 hover:text-slate-900 font-mono-code underline cursor-pointer"
                  >
                    Désélectionner tout
                  </button>
                )}
              </div>
            </div>

            {/* STICKY / PROMINENT BULK ACTION TOOLBAR */}
            {selectedAppIds.length > 0 && (
              <div className="p-4 bg-gradient-to-r from-[#002147] to-[#003366] text-white rounded-xl border border-[#D4AF37]/50 shadow-md flex flex-wrap items-center justify-between gap-4 animate-fadeIn">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37] text-[#002147] flex items-center justify-center font-bold font-mono-code text-sm">
                    {selectedAppIds.length}
                  </div>
                  <div>
                    <div className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#D4AF37]">
                      TRAITEMENT GROUPÉ DE DOSSIERS E-VISA
                    </div>
                    <p className="text-xs text-blue-100">
                      <strong>{selectedAppIds.length} dossier(s)</strong> sélectionné(s) pour instruction simultanée
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {/* Bulk Approve */}
                  <button
                    onClick={() => setBulkActionModal({ isOpen: true, type: 'APPROVE' })}
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs font-mono-code flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                    title="Approuver simultanément tous les dossiers sélectionnés"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approbation Groupée</span>
                  </button>

                  {/* Bulk Digital Verification Stamp */}
                  <button
                    onClick={() => setBulkActionModal({ isOpen: true, type: 'DIGITAL_STAMP' })}
                    className="px-3.5 py-2 rounded-lg bg-[#D4AF37] hover:bg-amber-400 text-[#002147] font-bold text-xs font-mono-code flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                    title="Apposer le sceau officiel cryptographique DGM"
                  >
                    <Award className="w-4 h-4 text-[#002147]" />
                    <span>Apposer Sceau Numérique</span>
                  </button>

                  {/* Bulk Request Info */}
                  <button
                    onClick={() => setBulkActionModal({ isOpen: true, type: 'REQUEST_INFO' })}
                    className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-mono-code flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                    title="Demander des compléments pour l'ensemble des dossiers"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Demande Compléments</span>
                  </button>

                  {/* Bulk Reject */}
                  <button
                    onClick={() => setBulkActionModal({ isOpen: true, type: 'REJECT' })}
                    className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs font-mono-code flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                    title="Rejeter les dossiers sélectionnés"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Rejet Groupé</span>
                  </button>
                </div>
              </div>
            )}

            {/* Applications Table with Checkbox Selection */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto shadow-xs">
              <table className="w-full text-left text-xs text-slate-800">
                <thead className="bg-slate-100 text-slate-700 uppercase font-mono-code text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="p-4 w-10 text-center">
                      <button
                        type="button"
                        onClick={handleToggleSelectAll}
                        className="p-1 text-slate-600 hover:text-[#002147] transition cursor-pointer"
                        title="Sélectionner / Désélectionner tous les dossiers filtrés"
                      >
                        {filteredApps.length > 0 && selectedAppIds.length === filteredApps.length ? (
                          <CheckSquare className="w-4 h-4 text-[#002147]" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                    </th>
                    <th className="p-4">Réf & Date</th>
                    <th className="p-4">Demandeur & Nationalité</th>
                    <th className="p-4">Passeport</th>
                    <th className="p-4">Service Sollicité</th>
                    <th className="p-4">Frais Trésor</th>
                    <th className="p-4">Statut Actuel</th>
                    <th className="p-4 text-right">Action Officier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono-code">
                  {filteredApps.map(app => {
                    const isSelected = selectedAppIds.includes(app.id);

                    return (
                      <tr 
                        key={app.id} 
                        className={`transition ${isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'}`}
                      >
                        <td className="p-4 text-center">
                          <button
                            type="button"
                            onClick={() => handleToggleSelectApp(app.id)}
                            className="p-1 text-slate-600 hover:text-[#002147] transition cursor-pointer"
                          >
                            {isSelected ? (
                              <CheckSquare className="w-4 h-4 text-[#002147]" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-300 hover:text-slate-500" />
                            )}
                          </button>
                        </td>
                        <td className="p-4">
                          <span className="font-bold text-slate-900 block">{app.referenceNumber}</span>
                          <span className="text-[10px] text-slate-500">{app.submissionDate}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-bold text-slate-900 font-sans block">{app.applicantName}</span>
                          <span className="text-[11px] text-slate-600 font-sans">{app.nationality}</span>
                        </td>
                        <td className="p-4 text-slate-700">{app.passportNumber}</td>
                        <td className="p-4">
                          <span className="font-sans text-[#002147] font-semibold">{app.serviceName}</span>
                          <span className="block text-[10px] text-slate-500">{app.entryPort}</span>
                        </td>
                        <td className="p-4 font-bold text-emerald-700">${app.amountPaid} USD</td>
                        <td className="p-4">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                            app.status === 'Approved'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                              : app.status === 'Additional Information Required'
                              ? 'bg-amber-50 text-amber-800 border-amber-300'
                              : app.status === 'Rejected'
                              ? 'bg-rose-50 text-rose-700 border-rose-300'
                              : 'bg-blue-50 text-blue-800 border-blue-300'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => setSelectedApp(app)}
                            className="px-3 py-1.5 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs transition inline-flex items-center gap-1 shadow-xs cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Instruire</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* TAB 2: LIVE BORDER RADAR FEED */}
        {activeTab === 'border_feed' && (
          <div className="space-y-6">
            {/* SVG / D3 Powered Border Radar Visualization Panel */}
            <BorderRadarPanel currentLang={currentLang} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-lg p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-600 animate-ping"></span>
                    <h3 className="font-bold text-slate-900 font-mono-code uppercase text-xs">
                      Télémétrie des Sas Frontières en Temps Réel
                    </h3>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono-code">Fréquence : Live Socket (1s)</span>
                </div>

                <div className="space-y-3 font-mono-code text-xs">
                  {liveEvents.map((evt, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded border flex items-start justify-between gap-3 ${
                        evt.type === 'warn'
                          ? 'bg-amber-50 border-amber-200 text-amber-900'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-[10px] text-slate-500 shrink-0">{evt.time}</span>
                        <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[#002147] border border-blue-200 text-[10px] shrink-0 font-bold">
                          {evt.loc}
                        </span>
                        <span>{evt.msg}</span>
                      </div>
                      {evt.type === 'warn' ? (
                        <AlertTriangle className="w-4 h-4 text-[#856404] shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Border KPIs */}
              <div className="space-y-4">
                <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2 shadow-xs">
                  <div className="text-xs text-slate-500 font-mono-code uppercase font-semibold">Taux de Concordance Biométrique</div>
                  <div className="text-3xl font-extrabold text-emerald-700 font-mono-code">99.82%</div>
                  <p className="text-xs text-slate-600">Algorithme d'empreintes et reconnaissance faciale conforme ICAO 9303.</p>
                </div>

                <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2 shadow-xs">
                  <div className="text-xs text-slate-500 font-mono-code uppercase font-semibold">Passages Sas E-Gates (24h)</div>
                  <div className="text-3xl font-extrabold text-[#002147] font-mono-code">14 290</div>
                  <p className="text-xs text-slate-600">Temps moyen de passage : 18 secondes / passager.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SECURITY AUDIT LOGS & COMPLIANCE TRAIL */}
        {activeTab === 'security_logs' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-slate-200">
              <div className="text-xs text-slate-600">
                <span>Journal d'audit horodaté sous clé cryptographique et intégrité SHA-256.</span>
              </div>
              <button
                onClick={handleExportPdf}
                disabled={isExportingPdf}
                className="px-3.5 py-1.5 bg-[#002147] hover:bg-[#003366] text-white text-xs font-mono-code font-bold rounded flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Télécharger Registre Officiel (PDF)</span>
              </button>
            </div>

            <AuditLog 
              logs={auditLogs} 
              currentRole={currentRole} 
              currentLang={currentLang} 
            />
          </div>
        )}

      </div>

      {/* Instruction Modal for Selected Application */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] text-[#856404] font-mono-code font-bold uppercase">
                  INSTRUCTION OFFICIELLE DGM • {selectedApp.referenceNumber}
                </span>
                <h3 className="text-lg font-extrabold text-[#002147] mt-0.5">
                  Dossier : {selectedApp.applicantName}
                </h3>
              </div>

              <button
                onClick={() => setSelectedApp(null)}
                className="p-1.5 rounded bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Application Data Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Numéro de Passeport :</span>
                <span className="font-bold text-slate-900 font-mono-code">{selectedApp.passportNumber}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Nationalité :</span>
                <span className="font-bold text-slate-900">{selectedApp.nationality}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Service Sollicité :</span>
                <span className="font-bold text-[#002147]">{selectedApp.serviceName}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Poste d'Entrée :</span>
                <span className="font-bold text-slate-900">{selectedApp.entryPort}</span>
              </div>
            </div>

            {/* Biometric Scan Trigger Button for Officer */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#002147]">
                <Scan className="w-4 h-4 text-[#002147] shrink-0" />
                <span className="font-semibold">Vérification de concordance biométrique & Registre National ONIP :</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBiometricTargetApp(selectedApp);
                  setIsBiometricModalOpen(true);
                }}
                className="px-3 py-1.5 bg-[#002147] hover:bg-[#003366] text-[#D4AF37] font-mono-code font-bold rounded text-xs border border-[#D4AF37]/50 flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tester Biométrie ONIP</span>
              </button>
            </div>

            {/* Officer Decision Note */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono-code">
                Note de Décision de l'Officier Instructeur
              </label>
              <textarea
                rows={3}
                placeholder="Indiquez les motifs de la décision ou le complément de document demandé..."
                value={officerNote}
                onChange={(e) => setOfficerNote(e.target.value)}
                className="w-full p-3 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
              />
            </div>

            {/* Action Decision Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleApprove(selectedApp)}
                className="py-3 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Approuver E-Visa</span>
              </button>

              <button
                type="button"
                onClick={() => handleRequestInfo(selectedApp)}
                className="py-3 rounded bg-[#D4AF37] hover:bg-[#c49f27] text-slate-950 font-bold text-xs shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Demander Complément</span>
              </button>

              <button
                type="button"
                onClick={() => handleReject(selectedApp)}
                className="py-3 rounded bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Rejeter la Demande</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Biometric Verification Modal for Admin Instruction */}
      {biometricTargetApp && (
        <BiometricVerificationModal
          isOpen={isBiometricModalOpen}
          onClose={() => {
            setIsBiometricModalOpen(false);
            setBiometricTargetApp(null);
          }}
          targetApplicantName={biometricTargetApp.applicantName}
          targetPassportNumber={biometricTargetApp.passportNumber}
          targetReference={biometricTargetApp.referenceNumber}
          currentLang={currentLang}
        />
      )}

    </section>
  );
};
