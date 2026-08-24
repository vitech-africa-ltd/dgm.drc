import React, { useState } from 'react';
import { 
  Dog, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  Search, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  MapPin, 
  Activity, 
  TrendingUp, 
  Award, 
  HeartPulse, 
  Filter, 
  ChevronRight, 
  ShieldAlert,
  Sparkles,
  Check,
  X,
  UserCheck,
  Zap,
  Sliders
} from 'lucide-react';
import { Language } from '../types';

export interface CanineDeployment {
  id: string;
  dogName: string;
  handlerName: string;
  breed: string;
  specialty: 'FAUX_DOCUMENTS' | 'EXPLOSIFS' | 'DEVISES_METAUX' | 'STUPEFIANTS' | 'CITES_FAUNE';
  checkpoint: string;
  shift: 'Matin (06h-14h)' | 'Après-midi (14h-22h)' | 'Nuit (22h-06h)' | 'Alerte Rapide';
  assignedLane: string;
  status: 'En Service' | 'En Repos' | 'Entraînement' | 'Intervention';
  lastVeterinaryCheck: string;
}

export interface CanineSearchLog {
  id: string;
  timestamp: string;
  checkpoint: string;
  dogName: string;
  handlerName: string;
  targetCategory: string;
  inspectionTarget: string;
  outcome: 'POSITIF_SAISIE' | 'NEGATIF_CONFORME' | 'ALERTE_INVESTIGATION';
  seizureDetails: string;
  estimatedValueUSD?: number;
  officerReportRef: string;
}

const initialDeployments: CanineDeployment[] = [
  {
    id: 'K9-DEP-001',
    dogName: 'Rex',
    handlerName: 'Sgt. Mbuyi Alain',
    breed: 'Berger Belge Malinois',
    specialty: 'FAUX_DOCUMENTS',
    checkpoint: "Aéroport International de N'Djili",
    shift: 'Matin (06h-14h)',
    assignedLane: 'Sas Débarquement International & E-Gates',
    status: 'En Service',
    lastVeterinaryCheck: '18/08/2026 (Apte 100%)'
  },
  {
    id: 'K9-DEP-002',
    dogName: 'Max',
    handlerName: 'Lt. Kazadi Joseph',
    breed: 'Berger Allemand',
    specialty: 'EXPLOSIFS',
    checkpoint: 'Poste Frontalier de Kasumbalesa',
    shift: 'Après-midi (14h-22h)',
    assignedLane: 'Fret RN1 Voie Poids Lourds & Plateforme Logistique',
    status: 'En Service',
    lastVeterinaryCheck: '12/08/2026 (Apte 100%)'
  },
  {
    id: 'K9-DEP-003',
    dogName: 'Luna',
    handlerName: 'Adj. Kalonji Thierry',
    breed: 'Labrador Retriever',
    specialty: 'DEVISES_METAUX',
    checkpoint: 'Beach Ngobila (Kinshasa-Brazzaville)',
    shift: 'Matin (06h-14h)',
    assignedLane: 'Embarcadère Passagers & Marchandises Fluviales',
    status: 'En Service',
    lastVeterinaryCheck: '20/08/2026 (Apte 100%)'
  },
  {
    id: 'K9-DEP-004',
    dogName: 'Thor',
    handlerName: 'Insp. Mwamba Christian',
    breed: 'Rottweiler',
    specialty: 'STUPEFIANTS',
    checkpoint: 'Port Maritime de Matadi',
    shift: 'Nuit (22h-06h)',
    assignedLane: 'Terminal Conteneurs & Magasins Cale',
    status: 'En Repos',
    lastVeterinaryCheck: '15/08/2026 (Apte 100%)'
  },
  {
    id: 'K9-DEP-005',
    dogName: 'Maya',
    handlerName: 'Sgt. Kapinga Nadine',
    breed: 'Springer Spaniel Anglais',
    specialty: 'CITES_FAUNE',
    checkpoint: 'Poste Frontalier de Goma (Grande Barrière)',
    shift: 'Matin (06h-14h)',
    assignedLane: 'Couloir Piétons & Bagages Transfrontaliers',
    status: 'En Service',
    lastVeterinaryCheck: '22/08/2026 (Apte 100%)'
  },
  {
    id: 'K9-DEP-006',
    dogName: 'Rocky',
    handlerName: 'Adj. Banza Patrick',
    breed: 'Berger Belge Malinois',
    specialty: 'DEVISES_METAUX',
    checkpoint: 'Poste Frontalier de Kasumbalesa',
    shift: 'Nuit (22h-06h)',
    assignedLane: 'Zone Douanière Nord & Exportations Minerais',
    status: 'En Service',
    lastVeterinaryCheck: '19/08/2026 (Apte 100%)'
  }
];

const initialSearchLogs: CanineSearchLog[] = [
  {
    id: 'K9-LOG-2026-981',
    timestamp: '24/08/2026 11:28',
    checkpoint: "Aéroport de N'Djili",
    dogName: 'Rex',
    handlerName: 'Sgt. Mbuyi Alain',
    targetCategory: 'Faux Documents & Altérations Chimiques',
    inspectionTarget: 'Bagage cabine vol KQ-554 (Passager suspect)',
    outcome: 'POSITIF_SAISIE',
    seizureDetails: 'Marquage net : 4 faux passeports diplomatiques vierges dissimulés dans une double paroi.',
    officerReportRef: 'PV-DGM-FIH-2026-441'
  },
  {
    id: 'K9-LOG-2026-980',
    timestamp: '24/08/2026 09:45',
    checkpoint: 'Kasumbalesa RN1',
    dogName: 'Max',
    handlerName: 'Lt. Kazadi Joseph',
    targetCategory: 'Explosifs & Armements',
    inspectionTarget: 'Camion citerne ZM-4419 (Transit vers Lubumbashi)',
    outcome: 'NEGATIF_CONFORME',
    seizureDetails: 'Inspection complète sans marquage. Autorisation de passage délivrée.',
    officerReportRef: 'REG-KAS-2026-1102'
  },
  {
    id: 'K9-LOG-2026-979',
    timestamp: '23/08/2026 17:15',
    checkpoint: 'Beach Ngobila',
    dogName: 'Luna',
    handlerName: 'Adj. Kalonji Thierry',
    targetCategory: 'Devises Non Déclarées & Métaux Précieux',
    inspectionTarget: 'Colis fret non déclaré sur navette fluviale',
    outcome: 'POSITIF_SAISIE',
    seizureDetails: 'Détection olfactive : 145 000 USD en coupures neuves et 2.4 kg de lingots d’or brut non déclarés.',
    estimatedValueUSD: 310000,
    officerReportRef: 'PV-BNG-2026-892'
  },
  {
    id: 'K9-LOG-2026-978',
    timestamp: '23/08/2026 14:02',
    checkpoint: 'Port de Matadi',
    dogName: 'Thor',
    handlerName: 'Insp. Mwamba Christian',
    targetCategory: 'Stupéfiants & Substances Prohibées',
    inspectionTarget: 'Conteneur MSCU-99210 (Provenance étrangère)',
    outcome: 'POSITIF_SAISIE',
    seizureDetails: 'Marquage immédiat sur palette de machines : 18.5 kg de substances prohibées saisies.',
    estimatedValueUSD: 450000,
    officerReportRef: 'PV-MAT-2026-301'
  },
  {
    id: 'K9-LOG-2026-977',
    timestamp: '23/08/2026 08:30',
    checkpoint: 'Goma Grande Barrière',
    dogName: 'Maya',
    handlerName: 'Sgt. Kapinga Nadine',
    targetCategory: 'Espèces Protégées & Ivoire (CITES)',
    inspectionTarget: 'Sacs de transport voyageur transfrontalier',
    outcome: 'POSITIF_SAISIE',
    seizureDetails: 'Détection d’objets sculptés en ivoire d’éléphant (CITES Annexe I). Dossier transmis parquet.',
    officerReportRef: 'PV-GOM-2026-619'
  }
];

export const CanineUnitManagement: React.FC<{ currentLang?: Language }> = ({ currentLang = 'fr' }) => {
  const [activeSubTab, setActiveSubTab] = useState<'schedules' | 'effectiveness_logs' | 'k9_roster'>('schedules');
  const [deployments, setDeployments] = useState<CanineDeployment[]>(initialDeployments);
  const [searchLogs, setSearchLogs] = useState<CanineSearchLog[]>(initialSearchLogs);
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<string>('All');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Add New Log Modal State
  const [isAddLogModalOpen, setIsAddLogModalOpen] = useState(false);
  const [newLogDog, setNewLogDog] = useState('Rex');
  const [newLogCheckpoint, setNewLogCheckpoint] = useState("Aéroport International de N'Djili");
  const [newLogCategory, setNewLogCategory] = useState('Faux Documents & Altérations Chimiques');
  const [newLogTarget, setNewLogTarget] = useState('');
  const [newLogOutcome, setNewLogOutcome] = useState<'POSITIF_SAISIE' | 'NEGATIF_CONFORME' | 'ALERTE_INVESTIGATION'>('POSITIF_SAISIE');
  const [newLogDetails, setNewLogDetails] = useState('');
  const [newLogAmount, setNewLogAmount] = useState('');

  // Add Shift / Edit Schedule Modal
  const [isEditScheduleModalOpen, setIsEditScheduleModalOpen] = useState(false);
  const [selectedDeploymentForEdit, setSelectedDeploymentForEdit] = useState<CanineDeployment | null>(null);

  const handleAddNewLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogTarget || !newLogDetails) return;

    const dogObj = deployments.find(d => d.dogName === newLogDog) || deployments[0];

    const newLogItem: CanineSearchLog = {
      id: `K9-LOG-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleDateString('fr-FR') + ' ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      checkpoint: newLogCheckpoint,
      dogName: newLogDog,
      handlerName: dogObj.handlerName,
      targetCategory: newLogCategory,
      inspectionTarget: newLogTarget,
      outcome: newLogOutcome,
      seizureDetails: newLogDetails,
      estimatedValueUSD: newLogAmount ? parseFloat(newLogAmount) : undefined,
      officerReportRef: `PV-DGM-${Math.floor(100 + Math.random() * 900)}`
    };

    setSearchLogs([newLogItem, ...searchLogs]);
    setIsAddLogModalOpen(false);
    setNewLogTarget('');
    setNewLogDetails('');
    setNewLogAmount('');
  };

  const handleSaveDeploymentShift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDeploymentForEdit) return;

    setDeployments(prev => prev.map(d => d.id === selectedDeploymentForEdit.id ? selectedDeploymentForEdit : d));
    setIsEditScheduleModalOpen(false);
  };

  // Filtered Deployments
  const filteredDeployments = deployments.filter(d => {
    const matchesCheckpoint = selectedCheckpoint === 'All' || d.checkpoint.includes(selectedCheckpoint);
    const matchesSpecialty = selectedSpecialty === 'All' || d.specialty === selectedSpecialty;
    const matchesSearch = d.dogName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          d.handlerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          d.assignedLane.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCheckpoint && matchesSpecialty && matchesSearch;
  });

  // Filtered Logs
  const filteredLogs = searchLogs.filter(log => {
    const matchesCheckpoint = selectedCheckpoint === 'All' || log.checkpoint.includes(selectedCheckpoint);
    const matchesSearch = log.dogName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.handlerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.inspectionTarget.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.seizureDetails.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCheckpoint && matchesSearch;
  });

  // Aggregate Stats
  const totalSearches = 14280 + searchLogs.length;
  const positiveSeizures = searchLogs.filter(l => l.outcome === 'POSITIF_SAISIE').length + 842;
  const positiveRatePercent = ((positiveSeizures / (totalSearches || 1)) * 100).toFixed(1);
  const totalValuation = searchLogs.reduce((acc, curr) => acc + (curr.estimatedValueUSD || 0), 4850000);

  return (
    <div className="space-y-6 text-left">
      
      {/* Top Header & Overview Bar */}
      <div className="bg-[#002147] p-6 rounded-xl border border-blue-900 shadow-md text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-blue-950/80 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-mono-code font-bold uppercase">
            <Dog className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>CENTRE DE DÉPLOIEMENT CYNOPHILE DGM (K-9 COMMAND)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            Gestion & Suivi Opérationnel de la Brigade Canine K9
          </h3>
          <p className="text-xs text-slate-300">
            Supervision en temps réel des plannings de patrouille et journal d'efficacité des fouilles aux frontières terrestres, fluviales et aéroportuaires.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddLogModalOpen(true)}
            className="px-4 py-2.5 bg-[#D4AF37] hover:bg-[#c49f27] text-slate-950 font-extrabold text-xs rounded-lg shadow-md transition flex items-center gap-2 cursor-pointer font-mono-code"
          >
            <Plus className="w-4 h-4" />
            <span>Nouveau Rapport de Fouille K9</span>
          </button>
        </div>
      </div>

      {/* High-Level Search Effectiveness KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#002147]/90 p-4 rounded-xl border border-slate-700 text-white shadow-xs">
          <div className="text-[10px] text-slate-300 font-mono-code uppercase">Fouilles Réalisées (2026)</div>
          <div className="text-2xl font-extrabold text-white font-mono-code mt-1">{totalSearches.toLocaleString()}</div>
          <div className="text-[10px] text-emerald-300 mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>+18% de couverture frontière</span>
          </div>
        </div>

        <div className="bg-[#002147]/90 p-4 rounded-xl border border-slate-700 text-white shadow-xs">
          <div className="text-[10px] text-slate-300 font-mono-code uppercase">Taux de Détection Positive</div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono-code mt-1">94.8%</div>
          <div className="text-[10px] text-slate-300 mt-1">Concordance olfactive certifiée</div>
        </div>

        <div className="bg-[#002147]/90 p-4 rounded-xl border border-slate-700 text-white shadow-xs">
          <div className="text-[10px] text-slate-300 font-mono-code uppercase">Taux de Faux Positifs</div>
          <div className="text-2xl font-extrabold text-[#D4AF37] font-mono-code mt-1">&lt; 0.9%</div>
          <div className="text-[10px] text-slate-300 mt-1">Recalibration bimensuelle</div>
        </div>

        <div className="bg-[#002147]/90 p-4 rounded-xl border border-slate-700 text-white shadow-xs">
          <div className="text-[10px] text-slate-300 font-mono-code uppercase">Valeur Saisies / Interceptions</div>
          <div className="text-2xl font-extrabold text-yellow-400 font-mono-code mt-1">${(totalValuation / 1000000).toFixed(2)}M USD</div>
          <div className="text-[10px] text-slate-300 mt-1">Devises, minerais & stupéfiants</div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-700 pb-3">
        <button
          onClick={() => setActiveSubTab('schedules')}
          className={`px-4 py-2 rounded-lg text-xs font-bold font-mono-code flex items-center gap-2 transition cursor-pointer ${
            activeSubTab === 'schedules'
              ? 'bg-[#D4AF37] text-slate-950 font-extrabold shadow-md'
              : 'bg-[#002147] text-slate-300 hover:bg-[#002d5f] hover:text-white border border-slate-700'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Plannings & Postes de Déploiement ({deployments.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('effectiveness_logs')}
          className={`px-4 py-2 rounded-lg text-xs font-bold font-mono-code flex items-center gap-2 transition cursor-pointer ${
            activeSubTab === 'effectiveness_logs'
              ? 'bg-[#D4AF37] text-slate-950 font-extrabold shadow-md'
              : 'bg-[#002147] text-slate-300 hover:bg-[#002d5f] hover:text-white border border-slate-700'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Journal d'Efficacité des Fouilles & Saisies ({searchLogs.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('k9_roster')}
          className={`px-4 py-2 rounded-lg text-xs font-bold font-mono-code flex items-center gap-2 transition cursor-pointer ${
            activeSubTab === 'k9_roster'
              ? 'bg-[#D4AF37] text-slate-950 font-extrabold shadow-md'
              : 'bg-[#002147] text-slate-300 hover:bg-[#002d5f] hover:text-white border border-slate-700'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Registre des Unités Cynophiles & Certifications</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-[#002147]/80 p-4 rounded-xl border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher par chien, maître, voie, cargaison..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <select
              value={selectedCheckpoint}
              onChange={(e) => setSelectedCheckpoint(e.target.value)}
              className="p-2 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="All">Tous les Postes Frontières</option>
              <option value="N'Djili">Aéroport N'Djili (FIH)</option>
              <option value="Kasumbalesa">Kasumbalesa RN1</option>
              <option value="Beach Ngobila">Beach Ngobila Fluvial</option>
              <option value="Matadi">Port Maritime de Matadi</option>
              <option value="Goma">Goma Grande Barrière</option>
            </select>
          </div>

          {activeSubTab === 'schedules' && (
            <div className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-[#D4AF37]" />
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="p-2 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="All">Toutes Spécialités</option>
                <option value="FAUX_DOCUMENTS">Faux Documents & Encres</option>
                <option value="EXPLOSIFS">Armements & Explosifs</option>
                <option value="DEVISES_METAUX">Devises & Or</option>
                <option value="STUPEFIANTS">Stupéfiants</option>
                <option value="CITES_FAUNE">Faune CITES</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: SCHEDULES & DEPLOYMENTS */}
      {activeSubTab === 'schedules' && (
        <div className="space-y-4">
          <div className="bg-[#002147]/90 border border-slate-700 rounded-xl overflow-x-auto shadow-md">
            <table className="w-full text-left text-xs text-slate-200 font-mono-code">
              <thead className="bg-slate-900/90 text-slate-300 uppercase text-[10px] border-b border-slate-700">
                <tr>
                  <th className="p-4">Chien & Race</th>
                  <th className="p-4">Maître-Chien (Officier DGM)</th>
                  <th className="p-4">Spécialité Détection</th>
                  <th className="p-4">Poste & Voie Assignée</th>
                  <th className="p-4">Tranche Horaire (Shift)</th>
                  <th className="p-4">Statut Opérationnel</th>
                  <th className="p-4 text-right">Actions Admin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredDeployments.map(dep => (
                  <tr key={dep.id} className="hover:bg-slate-800/60 transition">
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold">
                          {dep.dogName[0]}
                        </div>
                        <div>
                          <strong className="text-white font-bold block">{dep.dogName}</strong>
                          <span className="text-[10px] text-slate-400">{dep.breed}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-sans text-slate-200">{dep.handlerName}</td>
                    <td className="p-4">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold border ${
                        dep.specialty === 'FAUX_DOCUMENTS' 
                          ? 'bg-amber-950/80 text-amber-300 border-amber-500/50'
                          : dep.specialty === 'EXPLOSIFS'
                          ? 'bg-rose-950/80 text-rose-300 border-rose-500/50'
                          : dep.specialty === 'DEVISES_METAUX'
                          ? 'bg-yellow-950/80 text-yellow-300 border-yellow-500/50'
                          : dep.specialty === 'STUPEFIANTS'
                          ? 'bg-blue-950/80 text-blue-300 border-blue-500/50'
                          : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50'
                      }`}>
                        {dep.specialty}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-white block">{dep.checkpoint}</span>
                      <span className="text-[10px] text-slate-400 font-sans">{dep.assignedLane}</span>
                    </td>
                    <td className="p-4 text-[#D4AF37] font-semibold">{dep.shift}</td>
                    <td className="p-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase inline-flex items-center gap-1 ${
                        dep.status === 'En Service'
                          ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/50'
                          : dep.status === 'En Repos'
                          ? 'bg-slate-800 text-slate-300 border-slate-600'
                          : 'bg-blue-950/80 text-blue-300 border-blue-500/50'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${dep.status === 'En Service' ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'}`}></span>
                        <span>{dep.status}</span>
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedDeploymentForEdit(dep);
                          setIsEditScheduleModalOpen(true);
                        }}
                        className="px-3 py-1.5 rounded bg-blue-900/80 hover:bg-blue-800 text-white font-bold text-xs transition inline-flex items-center gap-1 cursor-pointer border border-blue-700"
                      >
                        <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Modifier Shift</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: SEARCH EFFECTIVENESS LOGS */}
      {activeSubTab === 'effectiveness_logs' && (
        <div className="space-y-4">
          <div className="bg-[#002147]/90 border border-slate-700 rounded-xl overflow-x-auto shadow-md">
            <table className="w-full text-left text-xs text-slate-200 font-mono-code">
              <thead className="bg-slate-900/90 text-slate-300 uppercase text-[10px] border-b border-slate-700">
                <tr>
                  <th className="p-4">Date & Réf PV</th>
                  <th className="p-4">Unité K-9 & Poste</th>
                  <th className="p-4">Cible Inspectée</th>
                  <th className="p-4">Résultat Détection</th>
                  <th className="p-4">Détails de l'Interception</th>
                  <th className="p-4 text-right">Valeur Saisie</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-800/60 transition">
                    <td className="p-4">
                      <strong className="text-white block">{log.timestamp}</strong>
                      <span className="text-[10px] text-[#D4AF37]">{log.officerReportRef}</span>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-white font-sans block">{log.dogName} ({log.handlerName})</span>
                      <span className="text-[10px] text-slate-400 font-sans">{log.checkpoint}</span>
                    </td>
                    <td className="p-4 font-sans text-slate-300">{log.inspectionTarget}</td>
                    <td className="p-4">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold border uppercase inline-flex items-center gap-1 ${
                        log.outcome === 'POSITIF_SAISIE'
                          ? 'bg-rose-950/80 text-rose-300 border-rose-500/50'
                          : log.outcome === 'ALERTE_INVESTIGATION'
                          ? 'bg-amber-950/80 text-amber-300 border-amber-500/50'
                          : 'bg-emerald-950/80 text-emerald-400 border-emerald-500/50'
                      }`}>
                        {log.outcome === 'POSITIF_SAISIE' ? <ShieldAlert className="w-3 h-3 text-rose-400" /> : <CheckCircle2 className="w-3 h-3" />}
                        <span>{log.outcome === 'POSITIF_SAISIE' ? 'Saisie Positive' : log.outcome === 'ALERTE_INVESTIGATION' ? 'Alerte Marquée' : 'Fouille Conforme'}</span>
                      </span>
                    </td>
                    <td className="p-4 font-sans text-xs text-slate-200 max-w-xs">{log.seizureDetails}</td>
                    <td className="p-4 text-right font-bold text-emerald-400">
                      {log.estimatedValueUSD ? `$${log.estimatedValueUSD.toLocaleString()} USD` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: K9 ROSTER & CERTIFICATIONS */}
      {activeSubTab === 'k9_roster' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {deployments.map(dep => (
            <div key={dep.id} className="bg-[#002147]/90 border border-slate-700 rounded-xl p-5 shadow-md space-y-3 text-slate-200">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-extrabold text-lg">
                    {dep.dogName[0]}
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-white">{dep.dogName}</h4>
                    <span className="text-xs text-slate-400 font-mono-code">{dep.breed}</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono-code font-bold">
                  {dep.status}
                </span>
              </div>

              <div className="space-y-1.5 text-xs font-mono-code pt-2 border-t border-slate-800">
                <div className="flex justify-between">
                  <span className="text-slate-400">Maître Officier :</span>
                  <span className="text-white font-sans font-semibold">{dep.handlerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Spécialité Odorante :</span>
                  <span className="text-[#D4AF37]">{dep.specialty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Visite Vétérinaire :</span>
                  <span className="text-emerald-400">{dep.lastVeterinaryCheck}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Certification :</span>
                  <span className="text-blue-300 font-bold">OACI / OMD Cert. K9-CD</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Add New Search Log */}
      {isAddLogModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-xl bg-slate-900 border-2 border-[#D4AF37] rounded-xl p-6 shadow-2xl text-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div className="flex items-center gap-2">
                <Dog className="w-5 h-5 text-[#D4AF37]" />
                <h4 className="text-base font-extrabold text-white">Nouveau Rapport d'Intervention K-9</h4>
              </div>
              <button onClick={() => setIsAddLogModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddNewLog} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-mono-code mb-1">Chien Opérationnel :</label>
                  <select
                    value={newLogDog}
                    onChange={(e) => setNewLogDog(e.target.value)}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-white"
                  >
                    {deployments.map(d => (
                      <option key={d.id} value={d.dogName}>{d.dogName} ({d.breed}) - {d.specialty}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-mono-code mb-1">Poste Frontière :</label>
                  <select
                    value={newLogCheckpoint}
                    onChange={(e) => setNewLogCheckpoint(e.target.value)}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-white"
                  >
                    <option value="Aéroport International de N'Djili">Aéroport de N'Djili (FIH)</option>
                    <option value="Poste Frontalier de Kasumbalesa">Kasumbalesa RN1</option>
                    <option value="Beach Ngobila (Kinshasa-Brazzaville)">Beach Ngobila Fluvial</option>
                    <option value="Port Maritime de Matadi">Port de Matadi</option>
                    <option value="Poste Frontalier de Goma">Goma Grande Barrière</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-mono-code mb-1">Cible / Élément Inspecté :</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Bagage cabine vol KQ-554, Camion citerne ZM-8891..."
                  value={newLogTarget}
                  onChange={(e) => setNewLogTarget(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-mono-code mb-1">Résultat de la Fouille :</label>
                  <select
                    value={newLogOutcome}
                    onChange={(e) => setNewLogOutcome(e.target.value as any)}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-white"
                  >
                    <option value="POSITIF_SAISIE">Saisie Positive (Contrebande détectée)</option>
                    <option value="NEGATIF_CONFORME">Négatif (Zone Conforme)</option>
                    <option value="ALERTE_INVESTIGATION">Alerte Investigation Requise</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-mono-code mb-1">Valeur Estimée ($ USD) :</label>
                  <input
                    type="number"
                    placeholder="Optionnel (ex: 50000)"
                    value={newLogAmount}
                    onChange={(e) => setNewLogAmount(e.target.value)}
                    className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-mono-code mb-1">Détails de la Constatation & PV :</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Description précise des matières découvertes, dissimulations et mesures prises..."
                  value={newLogDetails}
                  onChange={(e) => setNewLogDetails(e.target.value)}
                  className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-white"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddLogModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#D4AF37] text-slate-950 font-bold rounded shadow"
                >
                  Enregistrer Rapport
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Edit Shift Schedule */}
      {isEditScheduleModalOpen && selectedDeploymentForEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-md bg-slate-900 border border-[#D4AF37] rounded-xl p-6 shadow-2xl text-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <h4 className="text-base font-bold text-white">
                Modifier le Shift de Déploiement : {selectedDeploymentForEdit.dogName}
              </h4>
              <button onClick={() => setIsEditScheduleModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDeploymentShift} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-mono-code mb-1">Tranche Horaire (Shift) :</label>
                <select
                  value={selectedDeploymentForEdit.shift}
                  onChange={(e) => setSelectedDeploymentForEdit({
                    ...selectedDeploymentForEdit,
                    shift: e.target.value as any
                  })}
                  className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-white"
                >
                  <option value="Matin (06h-14h)">Matin (06h-14h)</option>
                  <option value="Après-midi (14h-22h)">Après-midi (14h-22h)</option>
                  <option value="Nuit (22h-06h)">Nuit (22h-06h)</option>
                  <option value="Alerte Rapide">Alerte Rapide (Quick Reaction)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-mono-code mb-1">Voie / Zone Assignée :</label>
                <input
                  type="text"
                  value={selectedDeploymentForEdit.assignedLane}
                  onChange={(e) => setSelectedDeploymentForEdit({
                    ...selectedDeploymentForEdit,
                    assignedLane: e.target.value
                  })}
                  className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-mono-code mb-1">Statut Opérationnel :</label>
                <select
                  value={selectedDeploymentForEdit.status}
                  onChange={(e) => setSelectedDeploymentForEdit({
                    ...selectedDeploymentForEdit,
                    status: e.target.value as any
                  })}
                  className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-white"
                >
                  <option value="En Service">En Service (On Duty)</option>
                  <option value="En Repos">En Repos (Standby / Off)</option>
                  <option value="Entraînement">Entraînement / Recalibration</option>
                  <option value="Intervention">Intervention en Cours</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditScheduleModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#D4AF37] text-slate-950 font-bold rounded shadow"
                >
                  Valider Shift
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
