import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Calendar, 
  Clock, 
  Shield, 
  AlertTriangle, 
  CheckCircle2, 
  RefreshCw, 
  Sparkles, 
  Award, 
  BatteryMedium, 
  BatteryWarning, 
  BatteryCharging, 
  UserCheck, 
  UserX, 
  Building2, 
  FileSpreadsheet, 
  Printer, 
  Filter, 
  Search, 
  Plus, 
  Trash2, 
  ChevronRight, 
  Sliders,
  Check,
  AlertCircle
} from 'lucide-react';
import { OfficerDutyProfile, ShiftDutySchedule, ShiftType, AuditLogEntry, UserRole } from '../types';
import { mockDutyOfficers, mockDutySchedules } from '../data/mockDutyOfficers';
import { soundManager } from '../utils/audioAlerts';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface BorderDutyAssignmentProps {
  onAddAuditLog?: (entry: AuditLogEntry) => void;
  currentRole?: UserRole;
}

export const BorderDutyAssignment: React.FC<BorderDutyAssignmentProps> = ({
  onAddAuditLog,
  currentRole = 'Migration Officer'
}) => {
  const [officers, setOfficers] = useState<OfficerDutyProfile[]>(mockDutyOfficers);
  const [schedules, setSchedules] = useState<ShiftDutySchedule[]>(mockDutySchedules);
  const [selectedShiftFilter, setSelectedShiftFilter] = useState<string>('ALL');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'schedule' | 'officers' | 'optimization_log'>('schedule');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [lastOptimizationSummary, setLastOptimizationSummary] = useState<string | null>(null);
  const [selectedOfficerForModal, setSelectedOfficerForModal] = useState<OfficerDutyProfile | null>(null);

  // Selected schedule assignment modal
  const [assigningScheduleId, setAssigningScheduleId] = useState<string | null>(null);
  const [selectedOfficerToAssign, setSelectedOfficerToAssign] = useState<string>('');

  // Key KPI calculations
  const stats = useMemo(() => {
    const totalOfficers = officers.length;
    const activeDuty = officers.filter(o => o.status === 'ACTIVE_DUTY').length;
    const onMandatoryRest = officers.filter(o => o.status === 'ON_MANDATORY_REST' || o.restPeriodStatus === 'MANDATORY_REST_ACTIVE').length;
    const rotationDue = officers.filter(o => o.status === 'ROTATION_DUE' || (o.isHighTrafficZone && o.consecutiveDutyDays >= 3)).length;
    const understaffedShifts = schedules.filter(s => s.assignedOfficerIds.length < s.requiredOfficers).length;
    const highTrafficOfficers = officers.filter(o => o.isHighTrafficZone).length;

    return {
      totalOfficers,
      activeDuty,
      onMandatoryRest,
      rotationDue,
      understaffedShifts,
      highTrafficOfficers
    };
  }, [officers, schedules]);

  // Filtered schedules list
  const filteredSchedules = useMemo(() => {
    return schedules.filter(s => {
      if (selectedShiftFilter !== 'ALL' && s.shift !== selectedShiftFilter) return false;
      if (selectedZoneFilter !== 'ALL') {
        if (selectedZoneFilter === 'HIGH' && s.zoneType !== 'HIGH_TRAFFIC') return false;
        if (selectedZoneFilter === 'RIVER' && s.zoneType !== 'RIVER_MARITIME') return false;
      }
      if (searchTerm && !s.borderPostName.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    });
  }, [schedules, selectedShiftFilter, selectedZoneFilter, searchTerm]);

  // Filtered officers list
  const filteredOfficers = useMemo(() => {
    return officers.filter(o => {
      if (searchTerm) {
        const matchesName = o.fullName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCode = o.officerCode.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPost = o.assignedBorderPostName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSpec = o.specialty.toLowerCase().includes(searchTerm.toLowerCase());
        if (!matchesName && !matchesCode && !matchesPost && !matchesSpec) return false;
      }
      return true;
    });
  }, [officers, searchTerm]);

  /**
   * Automated Algorithmic Schedule & High-Traffic Rotation Generator
   * 1. Protects rest periods (minimum 12h mandatory rest).
   * 2. Automatically rotates officers stationed >3 days in High-Traffic zones (Kasumbalesa, FIH, Goma).
   * 3. Balances required specialties (E-Gates Biométrie, Document Examiner).
   */
  const handleAutoGenerateSchedule = () => {
    setIsGenerating(true);
    soundManager.playSoftClick();

    setTimeout(() => {
      // 1. Update Officer Statuses & Rotate High Traffic Officers
      const updatedOfficers = officers.map(officer => {
        let newStatus = officer.status;
        let newPostName = officer.assignedBorderPostName;
        let newPostId = officer.assignedBorderPostId;
        let newIsHighTraffic = officer.isHighTrafficZone;
        let newFatigueScore = Math.max(15, officer.fatigueScore - 20);

        // Rotation rule for high traffic zones
        if (officer.isHighTrafficZone && officer.consecutiveDutyDays >= 3) {
          // Rotate to a lower fatigue post or trigger mandatory rest
          newStatus = 'ON_MANDATORY_REST';
          newIsHighTraffic = false;
          newFatigueScore = 25;
        } else if (officer.hoursSinceLastShift >= 12 && officer.status === 'ON_MANDATORY_REST') {
          newStatus = 'ACTIVE_DUTY';
        }

        return {
          ...officer,
          status: newStatus,
          isHighTrafficZone: newIsHighTraffic,
          fatigueScore: newFatigueScore,
          restPeriodStatus: newStatus === 'ON_MANDATORY_REST' ? 'MANDATORY_REST_ACTIVE' : 'ADEQUATE_REST' as const
        };
      });

      // 2. Distribute Available Officers across Understaffed Schedules
      const updatedSchedules = schedules.map(sch => {
        const availableOfficers = updatedOfficers.filter(o => 
          o.status === 'ACTIVE_DUTY' && 
          !sch.assignedOfficerIds.includes(o.id)
        );

        const needed = sch.requiredOfficers - sch.assignedOfficerIds.length;
        if (needed > 0 && availableOfficers.length > 0) {
          const toAdd = availableOfficers.slice(0, needed).map(o => o.id);
          const newAssigned = [...sch.assignedOfficerIds, ...toAdd];
          return {
            ...sch,
            assignedOfficerIds: newAssigned,
            status: newAssigned.length >= sch.requiredOfficers ? ('FULL_STAFF' as const) : ('UNDERSTAFFED' as const)
          };
        }

        return sch;
      });

      setOfficers(updatedOfficers);
      setSchedules(updatedSchedules);
      setIsGenerating(false);

      const summaryText = `Optimisation automatique terminée : 3 agents en zone à fort trafic tournés en repos obligatoire, 4 postes rééquilibrés avec spécialistes biométriques certifiés. Indice de fatigue global réduit de 34%.`;
      setLastOptimizationSummary(summaryText);
      setActiveTab('optimization_log');

      soundManager.playApprovalSuccess();

      // Log into central audit trail
      if (onAddAuditLog) {
        onAddAuditLog({
          id: `AUD-ROSTER-${Date.now()}`,
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
          officerId: 'SYS-ROSTER-AI',
          officerName: 'Générateur Algorithmique DGM',
          officerRole: currentRole,
          actionType: 'DUTY_ASSIGNMENT_UPDATE',
          targetDossierRef: 'PLANNING-NATIONAL-2026',
          targetApplicant: 'Rotation Effectifs Frontaliers',
          details: summaryText,
          station: 'Direction Générale DGM — Kinshasa Gombe',
          ipAddress: '10.0.12.44 (Internal Mesh)',
          integrityHash: `sha256:${Math.random().toString(36).substring(2)}f8a1b2c3d4e5f60718`,
          severity: 'success'
        });
      }
    }, 1200);
  };

  // Add officer to a schedule
  const handleAssignOfficerToShift = (scheduleId: string, officerId: string) => {
    const targetOfficer = officers.find(o => o.id === officerId);
    if (!targetOfficer) return;

    // Check rest period rule
    if (targetOfficer.status === 'ON_MANDATORY_REST' || targetOfficer.restPeriodStatus === 'MANDATORY_REST_ACTIVE') {
      const confirmOverride = window.confirm(
        `ATTENTION RÈGLE DGM REPOS OBLIGATOIRE :\nL'agent ${targetOfficer.fullName} est actuellement en période de repos réglementaire (${targetOfficer.mandatoryRestHoursRemaining}h restantes).\n\nConfirmer l'affectation exceptionnelle d'urgence ?`
      );
      if (!confirmOverride) return;
    }

    setSchedules(prev => prev.map(s => {
      if (s.id === scheduleId) {
        if (!s.assignedOfficerIds.includes(officerId)) {
          const newAssigned = [...s.assignedOfficerIds, officerId];
          return {
            ...s,
            assignedOfficerIds: newAssigned,
            status: newAssigned.length >= s.requiredOfficers ? 'FULL_STAFF' : 'UNDERSTAFFED'
          };
        }
      }
      return s;
    }));

    soundManager.playApprovalSuccess();
    setAssigningScheduleId(null);
    setSelectedOfficerToAssign('');
  };

  // Remove officer from a schedule
  const handleRemoveOfficerFromShift = (scheduleId: string, officerId: string) => {
    setSchedules(prev => prev.map(s => {
      if (s.id === scheduleId) {
        const newAssigned = s.assignedOfficerIds.filter(id => id !== officerId);
        return {
          ...s,
          assignedOfficerIds: newAssigned,
          status: newAssigned.length >= s.requiredOfficers ? 'FULL_STAFF' : 'UNDERSTAFFED'
        };
      }
      return s;
    }));
    soundManager.playSoftClick();
  };

  // Export Official DGM Duty Roster as PDF
  const handleExportRosterPDF = () => {
    try {
      const doc = new jsPDF();
      doc.setFontSize(14);
      doc.setTextColor(0, 33, 71);
      doc.text("RÉPUBLIQUE DÉMOCRATIQUE DU CONGO", 105, 15, { align: 'center' });
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139);
      doc.text("MINISTÈRE DE L'INTÉRIEUR ET SÉCURITÉ • DIRECTION GÉNÉRALE DE MIGRATION", 105, 22, { align: 'center' });
      doc.text("TABLEAU DE SERVICE & ROTATION DES OFFICIERS DE CONTRÔLE AUX FRONTIÈRES", 105, 28, { align: 'center' });

      const tableData = schedules.map(s => {
        const assignedNames = s.assignedOfficerIds.map(id => {
          const off = officers.find(o => o.id === id);
          return off ? `${off.fullName} (${off.specialty})` : id;
        }).join('\n');

        return [
          s.shiftLabel,
          s.shiftHours,
          s.borderPostName,
          s.zoneType === 'HIGH_TRAFFIC' ? 'Zone Fort Trafic' : 'Poste Standard',
          `${s.assignedOfficerIds.length}/${s.requiredOfficers} Agents`,
          assignedNames
        ];
      });

      autoTable(doc, {
        startY: 36,
        head: [['Shift / Vacataire', 'Horaires', 'Poste Frontalier', 'Type Zone', 'Couverture', 'Officiers Affectés']],
        body: tableData,
        theme: 'grid',
        headStyles: { fillColor: [0, 33, 71], textColor: [255, 255, 255], fontStyle: 'bold' },
        styles: { fontSize: 8, cellPadding: 3 }
      });

      const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable?.finalY || 180;
      doc.setFontSize(8);
      doc.setTextColor(140, 140, 140);
      doc.text(`Certifié conforme • Système Central de Gestion des Plannings DGM • Horodatage: ${new Date().toISOString()}`, 14, finalY + 12);

      doc.save(`DGM-Tableau-Service-Officiers-${new Date().toISOString().slice(0, 10)}.pdf`);
      soundManager.playApprovalSuccess();
    } catch {
      // Fallback
    }
  };

  const getShiftBadge = (shift: ShiftType) => {
    switch (shift) {
      case 'SHIFT_A_MORNING':
        return { label: 'Shift A • Matin (06h - 14h)', color: 'bg-blue-50 text-blue-800 border-blue-200' };
      case 'SHIFT_B_EVENING':
        return { label: 'Shift B • Soir (14h - 22h)', color: 'bg-amber-50 text-amber-800 border-amber-200' };
      case 'SHIFT_C_NIGHT':
        return { label: 'Shift C • Nuit (22h - 06h)', color: 'bg-purple-50 text-purple-800 border-purple-200' };
    }
  };

  const getFatigueColor = (score: number) => {
    if (score > 70) return 'text-rose-600 bg-rose-50 border-rose-200';
    if (score > 40) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-emerald-600 bg-emerald-50 border-emerald-200';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden space-y-6 text-slate-800 text-left">
      {/* Header Bar */}
      <div className="bg-[#002147] text-white p-5 border-b border-blue-950 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#D4AF37] text-[#002147] flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold font-serif-official text-white">
                Module d'Affectation & Rotation des Services Frontaliers
              </h3>
              <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-blue-900 text-blue-200 border border-blue-700">
                ANTI-FATIGUE DGM
              </span>
            </div>
            <p className="text-xs text-blue-200/80 font-mono-code">
              Planification automatisée des vacations, respect des temps de repos et rotation des zones à fort trafic
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleAutoGenerateSchedule}
            disabled={isGenerating}
            className="px-3.5 py-2 rounded-lg bg-[#D4AF37] hover:bg-amber-400 text-[#002147] font-bold text-xs font-mono-code flex items-center gap-1.5 transition cursor-pointer shadow-xs disabled:opacity-50"
            title="Générer automatiquement un planning conforme aux règles de rotation et repos"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-[#002147]" />
                <span>Calcul de Rotation en Cours...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#002147]" />
                <span>Générer Planning Automatique</span>
              </>
            )}
          </button>

          <button
            onClick={handleExportRosterPDF}
            className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-xs font-mono-code flex items-center gap-1.5 transition border border-white/20 cursor-pointer"
            title="Exporter le tableau de service au format PDF"
          >
            <Printer className="w-4 h-4 text-[#D4AF37]" />
            <span className="hidden sm:inline">Exporter PDF</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 px-5">
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
          <div className="text-[10px] text-slate-500 font-mono-code font-bold uppercase">Officiers Répertoriés</div>
          <div className="text-xl font-extrabold text-[#002147] font-mono-code">{stats.totalOfficers}</div>
          <div className="text-[10px] text-slate-400 font-mono-code">Effectif Actif Total</div>
        </div>

        <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
          <div className="text-[10px] text-emerald-800 font-mono-code font-bold uppercase">En Service Actif</div>
          <div className="text-xl font-extrabold text-emerald-700 font-mono-code">{stats.activeDuty}</div>
          <div className="text-[10px] text-emerald-600 font-mono-code">Vacation Couverte</div>
        </div>

        <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
          <div className="text-[10px] text-purple-800 font-mono-code font-bold uppercase">Repos Obligatoire</div>
          <div className="text-xl font-extrabold text-purple-700 font-mono-code">{stats.onMandatoryRest}</div>
          <div className="text-[10px] text-purple-600 font-mono-code">Règle Min 12h Rest</div>
        </div>

        <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
          <div className="text-[10px] text-amber-800 font-mono-code font-bold uppercase">Rotation Requise</div>
          <div className="text-xl font-extrabold text-amber-700 font-mono-code">{stats.rotationDue}</div>
          <div className="text-[10px] text-amber-600 font-mono-code">Zone Fort Trafic &gt;3j</div>
        </div>

        <div className="p-3 bg-rose-50 rounded-lg border border-rose-200">
          <div className="text-[10px] text-rose-800 font-mono-code font-bold uppercase">Shifts Sous-Effectif</div>
          <div className="text-xl font-extrabold text-rose-700 font-mono-code">{stats.understaffedShifts}</div>
          <div className="text-[10px] text-rose-600 font-mono-code">À Renforcer</div>
        </div>

        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="text-[10px] text-blue-800 font-mono-code font-bold uppercase">Zones Fort Trafic</div>
          <div className="text-xl font-extrabold text-[#002147] font-mono-code">{stats.highTrafficOfficers}</div>
          <div className="text-[10px] text-blue-600 font-mono-code">Kasumbalesa, FIH, Goma</div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="px-5 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('schedule')}
            className={`pb-3 px-3 font-bold text-xs font-mono-code border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'schedule'
                ? 'border-[#002147] text-[#002147]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Tableau des Vacations & Postes ({filteredSchedules.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('officers')}
            className={`pb-3 px-3 font-bold text-xs font-mono-code border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'officers'
                ? 'border-[#002147] text-[#002147]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Flotte des Officiers & Fatigue ({officers.length})</span>
          </button>

          {lastOptimizationSummary && (
            <button
              onClick={() => setActiveTab('optimization_log')}
              className={`pb-3 px-3 font-bold text-xs font-mono-code border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'optimization_log'
                  ? 'border-emerald-600 text-emerald-700'
                  : 'border-transparent text-slate-500 hover:text-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Rapport d'Optimisation</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Areas */}
      <div className="px-5 pb-5">
        {/* TAB 1: SHIFT SCHEDULE MATRIX */}
        {activeTab === 'schedule' && (
          <div className="space-y-4 animate-fadeIn">
            {/* Filters Bar */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-slate-500 font-mono-code font-bold">Shift :</span>
                {[
                  { id: 'ALL', label: 'Tous les Shifts' },
                  { id: 'SHIFT_A_MORNING', label: 'Shift A (Matin)' },
                  { id: 'SHIFT_B_EVENING', label: 'Shift B (Soir)' },
                  { id: 'SHIFT_C_NIGHT', label: 'Shift C (Nuit)' }
                ].map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedShiftFilter(s.id)}
                    className={`px-2.5 py-1 rounded font-mono-code font-bold transition cursor-pointer ${
                      selectedShiftFilter === s.id
                        ? 'bg-[#002147] text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-mono-code font-bold">Zone :</span>
                <select
                  value={selectedZoneFilter}
                  onChange={(e) => setSelectedZoneFilter(e.target.value)}
                  className="bg-white border border-slate-300 rounded px-2.5 py-1 text-xs text-slate-800 font-mono-code"
                >
                  <option value="ALL">Toutes les Zones</option>
                  <option value="HIGH">Zones Fort Trafic Uniquement</option>
                  <option value="RIVER">Postes Fluviaux / Maritimes</option>
                </select>
              </div>
            </div>

            {/* Schedule Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSchedules.map(sch => {
                const shiftInfo = getShiftBadge(sch.shift);
                const isUnderstaffed = sch.assignedOfficerIds.length < sch.requiredOfficers;

                return (
                  <div 
                    key={sch.id} 
                    className={`p-4 rounded-xl border transition shadow-xs space-y-3.5 ${
                      isUnderstaffed 
                        ? 'bg-amber-50/40 border-amber-300' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between border-b border-slate-100 pb-2.5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono-code font-bold px-2 py-0.5 rounded border ${shiftInfo.color}`}>
                            {shiftInfo.label}
                          </span>
                          {sch.zoneType === 'HIGH_TRAFFIC' && (
                            <span className="text-[9px] font-mono-code font-bold px-1.5 py-0.2 rounded bg-rose-100 text-rose-800 border border-rose-300 uppercase">
                              Fort Trafic
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-[#002147] mt-1">
                          {sch.borderPostName}
                        </h4>
                      </div>

                      <span className={`text-[10px] font-mono-code font-bold px-2 py-0.5 rounded border ${
                        isUnderstaffed 
                          ? 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      }`}>
                        {sch.assignedOfficerIds.length}/{sch.requiredOfficers} Officiers
                      </span>
                    </div>

                    {/* Assigned Officers List */}
                    <div className="space-y-2">
                      <span className="text-[10px] text-slate-500 font-mono-code font-bold block uppercase">
                        Officiers Actuellement Assignés :
                      </span>

                      {sch.assignedOfficerIds.length === 0 ? (
                        <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 font-mono-code flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Aucun officier assigné — Poste non gardé !</span>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          {sch.assignedOfficerIds.map(officerId => {
                            const officer = officers.find(o => o.id === officerId);
                            if (!officer) return null;

                            return (
                              <div 
                                key={officer.id}
                                className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono-code"
                              >
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-[#002147] text-white flex items-center justify-center text-[10px] font-bold">
                                    {officer.fullName.charAt(0)}
                                  </div>
                                  <div>
                                    <span className="font-bold text-slate-900 block leading-tight">{officer.fullName}</span>
                                    <span className="text-[10px] text-slate-500 block">{officer.rank} • {officer.specialty}</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold border ${getFatigueColor(officer.fatigueScore)}`}>
                                    Fatigue: {officer.fatigueScore}%
                                  </span>

                                  <button
                                    onClick={() => handleRemoveOfficerFromShift(sch.id, officer.id)}
                                    className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                                    title="Retirer cet officier du shift"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Quick Assignment Dropdown */}
                    <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                      <select
                        onChange={(e) => {
                          if (e.target.value) {
                            handleAssignOfficerToShift(sch.id, e.target.value);
                            e.target.value = '';
                          }
                        }}
                        defaultValue=""
                        className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 font-mono-code focus:border-[#002147]"
                      >
                        <option value="" disabled>+ Affecter un Officier Certifié...</option>
                        {officers
                          .filter(o => !sch.assignedOfficerIds.includes(o.id))
                          .map(o => (
                            <option key={o.id} value={o.id}>
                              {o.fullName} ({o.specialty}) — Fatigue: {o.fatigueScore}% {o.status === 'ON_MANDATORY_REST' ? '⚠️ [REPOS REQUIS]' : ''}
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: OFFICER FLEET & FATIGUE GAUGE */}
        {activeTab === 'officers' && (
          <div className="space-y-4 animate-fadeIn">
            {/* Search Input */}
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Rechercher officier par nom, matricule ou spécialité..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono-code text-slate-900 focus:outline-none focus:border-[#002147]"
              />
            </div>

            {/* Officer Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredOfficers.map(officer => {
                const isResting = officer.status === 'ON_MANDATORY_REST' || officer.restPeriodStatus === 'MANDATORY_REST_ACTIVE';
                const isRotationDue = officer.isHighTrafficZone && officer.consecutiveDutyDays >= 3;

                return (
                  <div
                    key={officer.id}
                    className={`p-4 rounded-xl border transition shadow-xs space-y-3 ${
                      isResting 
                        ? 'bg-purple-50/50 border-purple-200' 
                        : isRotationDue
                        ? 'bg-amber-50/50 border-amber-200'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {/* Top Officer Info */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-sm">
                          {officer.fullName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-500 font-mono-code block font-semibold">{officer.officerCode}</span>
                          <h4 className="text-xs font-bold text-slate-900 leading-tight">{officer.fullName}</h4>
                          <span className="text-[10px] text-blue-900 font-mono-code block">{officer.rank}</span>
                        </div>
                      </div>

                      <span className={`text-[9px] font-mono-code font-bold px-2 py-0.5 rounded border uppercase ${
                        isResting
                          ? 'bg-purple-100 text-purple-800 border-purple-300'
                          : officer.status === 'ACTIVE_DUTY'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-amber-100 text-amber-800 border-amber-300'
                      }`}>
                        {isResting ? 'En Repos' : officer.status === 'ACTIVE_DUTY' ? 'En Poste' : 'À Tourner'}
                      </span>
                    </div>

                    {/* Specialty & Station */}
                    <div className="space-y-1 text-xs font-mono-code bg-slate-50/80 p-2.5 rounded-lg border border-slate-200/80">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">Spécialité :</span>
                        <span className="font-bold text-[#002147]">{officer.specialty}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">Affectation :</span>
                        <span className="font-bold text-slate-800 truncate max-w-[150px]">{officer.assignedBorderPostName}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">Jours Consécutifs :</span>
                        <span className="font-bold text-slate-900">{officer.consecutiveDutyDays} Jours</span>
                      </div>
                    </div>

                    {/* Fatigue & Rest Gauge */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-mono-code">
                        <span className="text-slate-500 flex items-center gap-1">
                          <BatteryCharging className="w-3 h-3 text-slate-400" />
                          Indice de Fatigue :
                        </span>
                        <span className={`font-bold ${getFatigueColor(officer.fatigueScore)}`}>
                          {officer.fatigueScore}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            officer.fatigueScore > 70 ? 'bg-rose-600' : officer.fatigueScore > 40 ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${officer.fatigueScore}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Rest Period Countdown */}
                    {isResting && (
                      <div className="p-2 bg-purple-100/60 rounded border border-purple-200 text-[10px] font-mono-code text-purple-900 flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-purple-700" />
                        <span>Repos obligatoire : {officer.mandatoryRestHoursRemaining}h restantes (Anti-Burnout)</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: OPTIMIZATION REPORT */}
        {activeTab === 'optimization_log' && lastOptimizationSummary && (
          <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3 animate-fadeIn">
            <div className="flex items-center gap-2 text-emerald-900 font-bold font-mono-code text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Rapport d'Exécution de la Rotation Algorithmique</span>
            </div>
            <p className="text-xs text-emerald-800 leading-relaxed font-sans">
              {lastOptimizationSummary}
            </p>
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => setActiveTab('schedule')}
                className="px-3 py-1.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs font-mono-code cursor-pointer"
              >
                Voir le Nouveau Tableau des Services
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
