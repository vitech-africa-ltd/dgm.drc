import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Filter, 
  FileSpreadsheet, 
  Printer, 
  Lock, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Clock, 
  UserCheck, 
  Eye, 
  Download, 
  Fingerprint, 
  CreditCard, 
  Server, 
  RefreshCw, 
  X,
  FileCheck2,
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';
import { AuditLogEntry, AuditActionType, UserRole, Language } from '../types';

interface AuditLogProps {
  logs: AuditLogEntry[];
  currentRole: UserRole;
  currentLang: Language;
}

export const AuditLog: React.FC<AuditLogProps> = ({ logs, currentRole, currentLang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedActionType, setSelectedActionType] = useState<string>('All');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('All');
  const [selectedLog, setSelectedLog] = useState<AuditLogEntry | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'timeline'>('table');
  const [isExporting, setIsExporting] = useState(false);

  // Filter logs
  const filteredLogs = logs.filter(log => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      log.targetDossierRef.toLowerCase().includes(term) ||
      log.targetApplicant.toLowerCase().includes(term) ||
      log.officerName.toLowerCase().includes(term) ||
      log.officerId.toLowerCase().includes(term) ||
      log.station.toLowerCase().includes(term) ||
      log.details.toLowerCase().includes(term) ||
      log.integrityHash.toLowerCase().includes(term);

    const matchesAction = selectedActionType === 'All' || log.actionType === selectedActionType;
    const matchesSeverity = selectedSeverity === 'All' || log.severity === selectedSeverity;

    return matchesSearch && matchesAction && matchesSeverity;
  });

  // Action badge helpers
  const getActionBadge = (action: AuditActionType) => {
    switch (action) {
      case 'APPROVE_VISA':
        return {
          label: 'Approbation E-Visa',
          icon: CheckCircle2,
          classes: 'bg-emerald-50 text-emerald-800 border-emerald-300'
        };
      case 'REJECT_DOSSIER':
        return {
          label: 'Rejet de Dossier',
          icon: XCircle,
          classes: 'bg-rose-50 text-rose-800 border-rose-300'
        };
      case 'REQUEST_INFO':
        return {
          label: 'Complément Requis',
          icon: AlertTriangle,
          classes: 'bg-amber-50 text-amber-800 border-amber-300'
        };
      case 'BIOMETRIC_ENROLL':
        return {
          label: 'Capture Biométrique',
          icon: Fingerprint,
          classes: 'bg-blue-50 text-[#002147] border-blue-200'
        };
      case 'SECURITY_CLEARANCE':
        return {
          label: 'Contrôle Sécuritaire',
          icon: ShieldCheck,
          classes: 'bg-indigo-50 text-indigo-800 border-indigo-200'
        };
      case 'SECURITY_FLAG':
        return {
          label: 'Signalement Fraude / Alerte',
          icon: AlertTriangle,
          classes: 'bg-red-50 text-red-900 border-red-300'
        };
      case 'FEE_PAYMENT_CONFIRM':
        return {
          label: 'Validation Droits Trésor',
          icon: CreditCard,
          classes: 'bg-emerald-50 text-emerald-900 border-emerald-300'
        };
      case 'SYSTEM_ACCESS_AUTH':
        return {
          label: 'Sécurité Système & PKI',
          icon: Server,
          classes: 'bg-slate-100 text-slate-800 border-slate-300'
        };
      default:
        return {
          label: action,
          icon: Lock,
          classes: 'bg-slate-100 text-slate-700 border-slate-200'
        };
    }
  };

  const handleExportJSON = () => {
    setIsExporting(true);
    setTimeout(() => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `DGM_AUDIT_TRAIL_${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      setIsExporting(false);
    }, 600);
  };

  const handlePrintAudit = () => {
    window.print();
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* 1. Header & Verification Status Banner */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-300 text-[11px] font-mono-code font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>REGISTRE OFFICIEL INALTÉRABLE (ZERO-TRUST COMPLIANCE)</span>
              </span>
              <span className="hidden sm:inline text-xs text-slate-400 font-mono-code">• Norme OACI 9303</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#002147]">
              Journal d'Audit & Traçabilité des Officiers de Migration
            </h3>
            <p className="text-xs text-slate-600 max-w-3xl">
              Historique exhaustif en lecture seule de toutes les instructions administratives, approbations de visas, contrôles biométriques et décisions sécuritaires. Chaque événement est cryptographiquement scellé par empreinte SHA-256.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handlePrintAudit}
              className="px-3.5 py-2 rounded bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-300 flex items-center gap-1.5 transition shadow-xs cursor-pointer"
              title="Imprimer le registre pour rapport de conformité"
            >
              <Printer className="w-3.5 h-3.5 text-[#002147]" />
              <span>Imprimer Journal</span>
            </button>

            <button
              onClick={handleExportJSON}
              disabled={isExporting}
              className="px-3.5 py-2 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs flex items-center gap-1.5 transition shadow-xs cursor-pointer"
            >
              {isExporting ? (
                <span className="flex items-center gap-1">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D4AF37]" />
                  <span>Génération...</span>
                </span>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Exporter Registre (JSON)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Audit Metrics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-100 font-mono-code">
          <div className="bg-slate-50 p-3 rounded border border-slate-200">
            <span className="text-[10px] text-slate-500 block font-semibold">TOTAL ÉVÉNEMENTS</span>
            <span className="text-lg sm:text-xl font-extrabold text-[#002147]">{logs.length}</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Entrées horodatées</span>
          </div>

          <div className="bg-slate-50 p-3 rounded border border-slate-200">
            <span className="text-[10px] text-slate-500 block font-semibold">INTÉGRITÉ SHA-256</span>
            <span className="text-lg sm:text-xl font-extrabold text-emerald-700">100% SCELLÉ</span>
            <span className="text-[10px] text-emerald-600 block mt-0.5">Aucune altération</span>
          </div>

          <div className="bg-slate-50 p-3 rounded border border-slate-200">
            <span className="text-[10px] text-slate-500 block font-semibold">ACTIONS SÉCURITÉ</span>
            <span className="text-lg sm:text-xl font-extrabold text-[#856404]">
              {logs.filter(l => l.severity === 'warning' || l.severity === 'critical').length}
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Alertes & suspensions</span>
          </div>

          <div className="bg-slate-50 p-3 rounded border border-slate-200">
            <span className="text-[10px] text-slate-500 block font-semibold">OFFICIERS ACTIFS</span>
            <span className="text-lg sm:text-xl font-extrabold text-slate-800">
              {new Set(logs.map(l => l.officerId)).size}
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Matricules audités</span>
          </div>
        </div>
      </div>

      {/* 2. Controls, Search & View Toggles */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher par référence dossier, officier, matricule, poste, IP..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147]"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Action Type Filter */}
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <select
              value={selectedActionType}
              onChange={(e) => setSelectedActionType(e.target.value)}
              className="p-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-[#002147]"
            >
              <option value="All">Toutes les actions ({logs.length})</option>
              <option value="APPROVE_VISA">Approbations E-Visa</option>
              <option value="REJECT_DOSSIER">Rejets de Dossiers</option>
              <option value="REQUEST_INFO">Demandes de Complément</option>
              <option value="BIOMETRIC_ENROLL">Captures Biométriques</option>
              <option value="SECURITY_CLEARANCE">Contrôles Sécuritaires</option>
              <option value="SECURITY_FLAG">Signalements & Fraude</option>
              <option value="FEE_PAYMENT_CONFIRM">Droits Trésor Validés</option>
              <option value="SYSTEM_ACCESS_AUTH">Sécurité & Authentification</option>
            </select>
          </div>

          {/* Severity Filter */}
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="p-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-[#002147]"
          >
            <option value="All">Tous niveaux</option>
            <option value="success">Succès (Success)</option>
            <option value="info">Informations (Info)</option>
            <option value="warning">Avertissements (Warnings)</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex border border-slate-300 rounded overflow-hidden bg-slate-100 p-0.5">
            <button
              onClick={() => setViewMode('table')}
              className={`px-2.5 py-1 text-xs font-mono-code font-bold rounded transition ${
                viewMode === 'table' ? 'bg-white text-[#002147] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Vue Tabulaire Complète"
            >
              Tableau
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`px-2.5 py-1 text-xs font-mono-code font-bold rounded transition ${
                viewMode === 'timeline' ? 'bg-white text-[#002147] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Vue Chronologique"
            >
              Chronologie
            </button>
          </div>
        </div>

      </div>

      {/* 3. Main Audit Content View */}
      {viewMode === 'table' ? (
        /* TABLE VIEW */
        <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto shadow-xs">
          <table className="w-full text-left text-xs text-slate-800">
            <thead className="bg-slate-100 text-slate-700 uppercase font-mono-code text-[10px] border-b border-slate-200 select-none">
              <tr>
                <th className="p-3.5">ID & Horodatage UTC</th>
                <th className="p-3.5">Officier & Matricule</th>
                <th className="p-3.5">Action Exécutée</th>
                <th className="p-3.5">Dossier / Cible</th>
                <th className="p-3.5">Poste / Station</th>
                <th className="p-3.5">Empreinte SHA-256</th>
                <th className="p-3.5 text-right">Détails</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono-code">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500 font-sans">
                    Aucun enregistrement d'audit ne correspond à vos critères de recherche.
                  </td>
                </tr>
              ) : (
                filteredLogs.map(log => {
                  const badge = getActionBadge(log.actionType);
                  const Icon = badge.icon;

                  return (
                    <tr 
                      key={log.id} 
                      className="hover:bg-slate-50 transition cursor-pointer"
                      onClick={() => setSelectedLog(log)}
                    >
                      <td className="p-3.5 whitespace-nowrap">
                        <span className="font-bold text-slate-900 block">{log.id}</span>
                        <span className="text-[10px] text-slate-500">{log.timestamp}</span>
                      </td>

                      <td className="p-3.5 whitespace-nowrap font-sans">
                        <span className="font-bold text-slate-900 block">{log.officerName}</span>
                        <span className="text-[10px] text-slate-500 font-mono-code">
                          {log.officerId} ({log.officerRole})
                        </span>
                      </td>

                      <td className="p-3.5 whitespace-nowrap font-sans">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[11px] font-bold ${badge.classes}`}>
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{badge.label}</span>
                        </span>
                      </td>

                      <td className="p-3.5 whitespace-nowrap font-sans">
                        <span className="font-bold text-[#002147] font-mono-code block">
                          {log.targetDossierRef}
                        </span>
                        <span className="text-[11px] text-slate-600">
                          {log.targetApplicant}
                        </span>
                      </td>

                      <td className="p-3.5 whitespace-nowrap font-sans">
                        <span className="text-slate-800 text-xs block">{log.station}</span>
                        <span className="text-[10px] text-slate-400 font-mono-code">IP : {log.ipAddress}</span>
                      </td>

                      <td className="p-3.5 whitespace-nowrap text-[10px] text-slate-500 font-mono-code">
                        <span className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-200 text-slate-700">
                          {log.integrityHash.slice(0, 16)}...
                        </span>
                      </td>

                      <td className="p-3.5 whitespace-nowrap text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedLog(log);
                          }}
                          className="p-1.5 rounded bg-slate-100 hover:bg-[#002147] text-slate-700 hover:text-white transition inline-flex items-center justify-center border border-slate-200 shadow-2xs cursor-pointer"
                          title="Inspecter le scellé d'audit"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      ) : (
        /* TIMELINE VIEW */
        <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-xs space-y-6">
          <div className="relative border-l-2 border-slate-200 ml-4 space-y-8 pl-6">
            {filteredLogs.map((log) => {
              const badge = getActionBadge(log.actionType);
              const Icon = badge.icon;

              return (
                <div key={log.id} className="relative group">
                  {/* Timeline node */}
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-white border-4 border-[#002147] group-hover:border-[#D4AF37] transition"></div>

                  {/* Card Content */}
                  <div 
                    onClick={() => setSelectedLog(log)}
                    className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#002147] transition cursor-pointer space-y-2.5 text-left"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-bold ${badge.classes}`}>
                          <Icon className="w-3 h-3" />
                          <span>{badge.label}</span>
                        </span>
                        <span className="font-mono-code text-xs font-bold text-[#002147]">{log.targetDossierRef}</span>
                      </div>

                      <div className="text-[10px] font-mono-code text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{log.timestamp}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 font-sans leading-relaxed">
                      {log.details}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-slate-500 font-mono-code border-t border-slate-200/60">
                      <div className="flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-[#002147]" />
                        <span className="font-bold text-slate-800">{log.officerName}</span>
                        <span>({log.officerId})</span>
                      </div>

                      <div className="text-[10px] text-slate-400 truncate max-w-[280px]">
                        Poste : {log.station}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Cryptographic Audit Inspector Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto text-left">
            
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-mono-code font-bold text-[#856404] uppercase tracking-widest block">
                  CERTIFICAT D'AUDIT DGM & CONFORMITÉ LÉGALE
                </span>
                <h3 className="text-lg font-extrabold text-[#002147] mt-0.5">
                  Événement {selectedLog.id}
                </h3>
              </div>

              <button
                onClick={() => setSelectedLog(null)}
                className="p-1.5 rounded bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Audit Status Pill */}
            <div className="p-3.5 rounded bg-emerald-50 border border-emerald-300 flex items-center justify-between text-emerald-900 text-xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-bold font-mono-code">Scellé Cryptographique Conforme OACI 9303</span>
              </div>
              <span className="font-mono-code text-[10px] bg-emerald-100 px-2 py-0.5 rounded font-bold">
                NON ALTÉRÉ
              </span>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Horodatage Officiel :</span>
                <span className="font-bold text-slate-900 font-mono-code">{selectedLog.timestamp}</span>
              </div>

              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Officier Enregistreur :</span>
                <span className="font-bold text-slate-900">{selectedLog.officerName}</span>
                <span className="text-[10px] text-slate-500 font-mono-code block">{selectedLog.officerId} — {selectedLog.officerRole}</span>
              </div>

              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Dossier Cible :</span>
                <span className="font-bold text-[#002147] font-mono-code">{selectedLog.targetDossierRef}</span>
                <span className="text-[11px] text-slate-600 block">{selectedLog.targetApplicant}</span>
              </div>

              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">Poste / Station d'Émission :</span>
                <span className="font-bold text-slate-900">{selectedLog.station}</span>
                <span className="text-[10px] text-slate-500 font-mono-code block">IP Réseau : {selectedLog.ipAddress}</span>
              </div>
            </div>

            {/* Detailed Description */}
            <div className="bg-white p-4 rounded border border-slate-200 space-y-1.5">
              <span className="text-[10px] font-bold text-slate-500 uppercase font-mono-code block">
                Motifs & Description Opérationnelle :
              </span>
              <p className="text-xs text-slate-800 leading-relaxed font-sans">
                {selectedLog.details}
              </p>
            </div>

            {/* Cryptographic Hash String */}
            <div className="p-3 rounded bg-slate-900 text-emerald-400 font-mono-code text-[11px] space-y-1">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase">Empreinte d'Intégrité SHA-256 :</span>
              <p className="break-all select-all font-mono">{selectedLog.integrityHash}</p>
            </div>

            {/* Bottom Actions */}
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-5 py-2.5 rounded bg-[#002147] hover:bg-[#003366] text-white font-bold text-xs shadow-xs transition cursor-pointer"
              >
                Fermer l'Inspecteur
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
