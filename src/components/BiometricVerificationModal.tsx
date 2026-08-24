import React, { useState, useEffect } from 'react';
import { 
  Fingerprint, 
  Eye, 
  ScanFace, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ShieldCheck, 
  ShieldAlert, 
  RefreshCw, 
  Lock, 
  Key, 
  X, 
  Activity, 
  Zap, 
  Sparkles, 
  Download, 
  QrCode,
  Check,
  Radio,
  Scan,
  Cpu,
  Layers,
  Database,
  Search,
  UserCheck,
  UserX,
  FileCheck,
  AlertOctagon,
  FileBadge
} from 'lucide-react';
import { Language, VerifiedDocument } from '../types';

interface BiometricVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetApplicantName?: string;
  targetPassportNumber?: string;
  targetReference?: string;
  documentData?: VerifiedDocument | null;
  currentLang?: Language;
}

// Mock National Identity Registry Citizen Records (ONIP / RNP / DGM AFIS)
interface NationalRegistryRecord {
  id: string;
  nni: string; // Numéro National d'Identification
  fullName: string;
  dateOfBirth: string;
  gender: 'M' | 'F';
  placeOfBirth: string;
  passportNumber: string;
  registryStatus: 'VALID_REGISTERED' | 'BIOMETRIC_MISMATCH' | 'WANTED_INTERPOL' | 'EXPIRED_DOCUMENT';
  facialConcordancePercent: number;
  fingerprintMinutiaeScore: number;
  livePhotoUrl: string;
  registryPhotoUrl: string;
  interpolNotice: boolean;
  interpolDetails?: string;
  discrepancyNote?: string;
  chipCertificateStatus: 'VALID_ICAO_PKD' | 'CERTIFICATE_REVOKED' | 'INVALID_SIGNATURE';
}

const mockRegistryRecords: NationalRegistryRecord[] = [
  {
    id: 'REG-001',
    nni: 'CD-1984-0214-00921',
    fullName: 'KABONGO TSHILOMBO Jean-Luc',
    dateOfBirth: '14 Février 1984',
    gender: 'M',
    placeOfBirth: 'Kinshasa (Gombe)',
    passportNumber: 'OP-982341-CD',
    registryStatus: 'VALID_REGISTERED',
    facialConcordancePercent: 99.4,
    fingerprintMinutiaeScore: 98.6,
    livePhotoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    registryPhotoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    interpolNotice: false,
    chipCertificateStatus: 'VALID_ICAO_PKD'
  },
  {
    id: 'REG-002',
    nni: 'CD-1991-0708-04812',
    fullName: 'MUKENDI KALALA Patrick',
    dateOfBirth: '08 Juillet 1991',
    gender: 'M',
    placeOfBirth: 'Lubumbashi',
    passportNumber: 'OP-441209-CD',
    registryStatus: 'BIOMETRIC_MISMATCH',
    facialConcordancePercent: 41.2,
    fingerprintMinutiaeScore: 34.0,
    livePhotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    registryPhotoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    interpolNotice: false,
    discrepancyNote: 'Divergence faciale critique : La biométrie du porteur actuel ne concorde pas avec la photo d’enrôlement au Registre National ONIP (Usurpation potentielle d’identité).',
    chipCertificateStatus: 'VALID_ICAO_PKD'
  },
  {
    id: 'REG-003',
    nni: 'CD-1988-0522-07739',
    fullName: 'TSHIBANDA Eric Baudouin',
    dateOfBirth: '22 Mai 1988',
    gender: 'M',
    placeOfBirth: 'Goma',
    passportNumber: 'OP-773190-CD',
    registryStatus: 'WANTED_INTERPOL',
    facialConcordancePercent: 98.2,
    fingerprintMinutiaeScore: 97.5,
    livePhotoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80',
    registryPhotoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80',
    interpolNotice: true,
    interpolDetails: 'NOTICE ROUGE INTERPOL N° 2026/A-941 : Mandat d’arrêt international émis pour fraude documentaire transfrontalière et interdiction de sortie du territoire national.',
    chipCertificateStatus: 'CERTIFICATE_REVOKED'
  },
  {
    id: 'REG-004',
    nni: 'CD-1995-1011-03290',
    fullName: 'MASIKA KANYERE Blandine',
    dateOfBirth: '11 Octobre 1995',
    gender: 'F',
    placeOfBirth: 'Bukavu',
    passportNumber: 'OP-662981-CD',
    registryStatus: 'VALID_REGISTERED',
    facialConcordancePercent: 99.7,
    fingerprintMinutiaeScore: 99.1,
    livePhotoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    registryPhotoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    interpolNotice: false,
    chipCertificateStatus: 'VALID_ICAO_PKD'
  }
];

export const BiometricVerificationModal: React.FC<BiometricVerificationModalProps> = ({
  isOpen,
  onClose,
  targetApplicantName = "KABONGO TSHILOMBO Jean-Luc",
  targetPassportNumber = "OP-982341-CD",
  targetReference = "DGM-2026-8849-CD",
  documentData,
  currentLang = 'fr'
}) => {
  const [activeTab, setActiveTab] = useState<'registry_validation' | 'fingerprint' | 'retinal' | 'facial' | 'combined'>('registry_validation');
  const [scanState, setScanState] = useState<'IDLE' | 'SCANNING' | 'ANALYZING' | 'MATCH_SUCCESS' | 'MATCH_FAILED' | 'FLAGGED_ALERT'>('IDLE');
  const [progress, setProgress] = useState(0);
  const [currentStepText, setCurrentStepText] = useState('En attente d’interrogation du Registre National...');
  
  // Registry verification input & selection state
  const [selectedRegistryPersona, setSelectedRegistryPersona] = useState<NationalRegistryRecord>(mockRegistryRecords[0]);
  const [inputNni, setInputNni] = useState(mockRegistryRecords[0].nni);
  const [inputPassport, setInputPassport] = useState(mockRegistryRecords[0].passportNumber);

  // Optical & sensors telemetry
  const [minutiaePointsCount, setMinutiaePointsCount] = useState(0);
  const [nfiqQuality, setNfiqQuality] = useState(98.5);
  const [irisCryptsCount, setIrisCryptsCount] = useState(0);
  const [facialLandmarksCount, setFacialLandmarksCount] = useState(0);
  const [simulateAnomaly, setSimulateAnomaly] = useState(false);
  const [scannerResolution, setScannerResolution] = useState<'500_DPI' | '1000_DPI'>('1000_DPI');

  useEffect(() => {
    if (isOpen) {
      setScanState('IDLE');
      setProgress(0);
      setCurrentStepText('Système prêt : Sélectionnez une identité ou interrogez le Registre National ONIP.');
      setMinutiaePointsCount(0);
      setIrisCryptsCount(0);
      setFacialLandmarksCount(0);
    }
  }, [isOpen]);

  // Handle Preset Persona Selection
  const handleSelectPersona = (persona: NationalRegistryRecord) => {
    setSelectedRegistryPersona(persona);
    setInputNni(persona.nni);
    setInputPassport(persona.passportNumber);
    setScanState('IDLE');
    setProgress(0);
    setCurrentStepText(`Identité chargée : ${persona.fullName} (NNI: ${persona.nni})`);
  };

  // Run National Identity Registry & Biometric Validation Simulation
  const handleStartRegistryValidation = () => {
    setScanState('SCANNING');
    setProgress(0);
    setMinutiaePointsCount(0);
    setIrisCryptsCount(0);
    setFacialLandmarksCount(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev < 25) {
          setCurrentStepText('Interrogation du serveur central du Registre National de la Population (ONIP)...');
          setMinutiaePointsCount(Math.floor(prev * 1.5));
          return prev + 6;
        } else if (prev < 55) {
          setCurrentStepText('Extraction des gabarits biométriques 10-Doigts AFIS & Vecteurs faciaux ICAO Doc 9303...');
          setMinutiaePointsCount(Math.floor(prev * 1.6));
          setFacialLandmarksCount(Math.floor(prev * 1.2));
          return prev + 7;
        } else if (prev < 85) {
          setCurrentStepText('Comparaison euclidienne en temps réel vs Photo Live Sas & Base INTERPOL SLTD...');
          setMinutiaePointsCount(84);
          setFacialLandmarksCount(68);
          return prev + 5;
        } else {
          clearInterval(interval);
          setScanState('ANALYZING');
          
          setTimeout(() => {
            if (selectedRegistryPersona.registryStatus === 'WANTED_INTERPOL') {
              setScanState('FLAGGED_ALERT');
              setCurrentStepText('ALERTE SÉCURITÉ NATIONALE : Signalement INTERPOL Notice Rouge actif !');
            } else if (selectedRegistryPersona.registryStatus === 'BIOMETRIC_MISMATCH' || simulateAnomaly) {
              setScanState('MATCH_FAILED');
              setCurrentStepText('ÉCHEC D’AUTHENTIFICATION : Divergence biométrique détectée vs Registre National !');
            } else {
              setScanState('MATCH_SUCCESS');
              setCurrentStepText('AUTHENTIFICATION CONFORME : Identité certifiée et concordance biométrique 99.4% (ONIP Validé).');
            }
          }, 600);

          return 100;
        }
      });
    }, 90);
  };

  if (!isOpen) return null;

  const applicantName = selectedRegistryPersona?.fullName || documentData?.holderName || targetApplicantName;
  const passportNum = selectedRegistryPersona?.passportNumber || documentData?.documentNumber || targetPassportNumber;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn text-left text-slate-800">
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl border-2 border-[#D4AF37] overflow-hidden flex flex-col max-h-[94vh]">
        
        {/* Header */}
        <div className="bg-[#002147] text-white p-4 sm:p-5 border-b-2 border-[#D4AF37] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-900/80 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-inner">
              <Scan className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-[#D4AF37] bg-blue-950 px-2 py-0.5 rounded border border-[#D4AF37]/30">
                  DGM AFIS & REGISTRE NATIONAL ONIP v4.2
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">
                Contrôle Biométrique & Authentification Registre National d'Identité
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-blue-900/80 hover:bg-blue-800 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer"
            title="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 bg-slate-50">
          
          {/* Quick Simulation Persona Bar */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#002147] font-mono-code uppercase flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Simulateur d'Identités du Registre National (ONIP / RDC) :</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono-code">Cliquez sur un profil de test</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs font-mono-code">
              {mockRegistryRecords.map(persona => {
                const isSelected = selectedRegistryPersona.id === persona.id;
                let badgeColor = 'border-emerald-300 bg-emerald-50 text-emerald-900';
                if (persona.registryStatus === 'BIOMETRIC_MISMATCH') {
                  badgeColor = 'border-amber-300 bg-amber-50 text-amber-900';
                } else if (persona.registryStatus === 'WANTED_INTERPOL') {
                  badgeColor = 'border-rose-300 bg-rose-50 text-rose-900';
                }

                return (
                  <button
                    key={persona.id}
                    onClick={() => handleSelectPersona(persona)}
                    className={`p-2 rounded-lg border text-left transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#002147] bg-blue-50/80 ring-2 ring-[#002147]/20 shadow-xs'
                        : `${badgeColor} hover:opacity-90`
                    }`}
                  >
                    <div className="font-bold truncate text-[11px]">{persona.fullName.split(' ')[0]} {persona.fullName.split(' ')[1]}</div>
                    <div className="text-[9px] text-slate-600 mt-1 flex items-center justify-between">
                      <span>{persona.passportNumber}</span>
                      <span className="font-bold uppercase">
                        {persona.registryStatus === 'VALID_REGISTERED' ? 'Conforme' : persona.registryStatus === 'BIOMETRIC_MISMATCH' ? 'Mismatch' : 'Interpol'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
            <button
              onClick={() => { setActiveTab('registry_validation'); setScanState('IDLE'); setProgress(0); }}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold font-mono-code flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'registry_validation'
                  ? 'bg-[#002147] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <UserCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Contrôle Croisé Registre National (Match / Mismatch)</span>
            </button>

            <button
              onClick={() => { setActiveTab('fingerprint'); setScanState('IDLE'); setProgress(0); }}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold font-mono-code flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'fingerprint'
                  ? 'bg-[#002147] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Fingerprint className="w-4 h-4 text-[#D4AF37]" />
              <span>Dactyloscopie Optique 1000 DPI</span>
            </button>

            <button
              onClick={() => { setActiveTab('retinal'); setScanState('IDLE'); setProgress(0); }}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold font-mono-code flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'retinal'
                  ? 'bg-[#002147] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Eye className="w-4 h-4 text-[#D4AF37]" />
              <span>Iris & Rétine Spectrale</span>
            </button>

            <button
              onClick={() => { setActiveTab('facial'); setScanState('IDLE'); setProgress(0); }}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold font-mono-code flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'facial'
                  ? 'bg-[#002147] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <ScanFace className="w-4 h-4 text-[#D4AF37]" />
              <span>Vivacité Faciale 3D</span>
            </button>
          </div>

          {/* MAIN TAB 1: NATIONAL IDENTITY REGISTRY VALIDATION (MATCH / MISMATCH SIMULATOR) */}
          {activeTab === 'registry_validation' && (
            <div className="space-y-6">
              
              {/* Split Comparison Window: Live Capture vs National Registry Database Record */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Left: Live Captured Biometric Data (Sas E-Gate) */}
                <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
                        <h4 className="text-xs font-bold font-mono-code text-[#002147] uppercase">
                          A. Capture Live au Sas Frontière (Poste E-Gate)
                        </h4>
                      </div>
                      <span className="text-[10px] bg-blue-50 text-[#002147] px-2 py-0.5 rounded font-mono-code font-bold">
                        Capteur 4K Optique
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                      <div className="relative w-36 h-44 rounded-xl overflow-hidden border-2 border-blue-900 bg-slate-900 shrink-0 shadow-md">
                        <img 
                          src={selectedRegistryPersona.livePhotoUrl} 
                          alt="Live Capture"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {scanState === 'SCANNING' && (
                          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-blue-400 via-emerald-300 to-blue-400 shadow-[0_0_15px_#38bdf8] animate-pulse" style={{ top: `${progress}%` }} />
                        )}
                        <div className="absolute bottom-1 inset-x-1 bg-black/75 backdrop-blur-xs text-white text-[9px] font-mono-code text-center py-0.5 rounded">
                          FLUX LIVE 1080p
                        </div>
                      </div>

                      <div className="space-y-2 text-xs font-mono-code flex-1 w-full">
                        <div className="p-2 bg-slate-50 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Titulaire Présumé :</span>
                          <strong className="text-slate-900 font-bold">{applicantName}</strong>
                        </div>
                        <div className="p-2 bg-slate-50 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">N° Passeport Présenté :</span>
                          <strong className="text-[#002147] font-bold">{passportNum}</strong>
                        </div>
                        <div className="p-2 bg-slate-50 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Puce ICAO e-Passport :</span>
                          <span className="text-emerald-700 font-bold inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Authentique (Certificat PKD)</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono-code text-slate-600">
                    <span>Vivacité faciale : 99.8% (Pass)</span>
                    <span>Masque / Deepfake : Négatif</span>
                  </div>
                </div>

                {/* Right: National Identity Registry Master Record (ONIP) */}
                <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-[#D4AF37]" />
                        <h4 className="text-xs font-bold font-mono-code text-[#002147] uppercase">
                          B. Fiche Référence Registre National (ONIP / RNP)
                        </h4>
                      </div>
                      <span className="text-[10px] bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded font-mono-code font-bold">
                        Enrôlement Souverain
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                      <div className="relative w-36 h-44 rounded-xl overflow-hidden border-2 border-[#D4AF37] bg-slate-900 shrink-0 shadow-md">
                        <img 
                          src={selectedRegistryPersona.registryPhotoUrl} 
                          alt="National Registry Record"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute bottom-1 inset-x-1 bg-black/75 backdrop-blur-xs text-[#D4AF37] text-[9px] font-mono-code text-center py-0.5 rounded">
                          ONIP MASTER DB
                        </div>
                      </div>

                      <div className="space-y-2 text-xs font-mono-code flex-1 w-full">
                        <div className="p-2 bg-slate-50 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">N° National d'Identification (NNI) :</span>
                          <strong className="text-slate-900 font-bold">{selectedRegistryPersona.nni}</strong>
                        </div>
                        <div className="p-2 bg-slate-50 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Date & Lieu de Naissance :</span>
                          <span className="text-slate-800">{selectedRegistryPersona.dateOfBirth} ({selectedRegistryPersona.placeOfBirth})</span>
                        </div>
                        <div className="p-2 bg-slate-50 rounded border border-slate-200">
                          <span className="text-[10px] text-slate-500 block">Statut au Registre :</span>
                          <span className="font-bold text-slate-900 uppercase">{selectedRegistryPersona.registryStatus}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono-code text-slate-600">
                    <span>Base : ONIP Kinshasa Central</span>
                    <span className="text-slate-500">Hash SHA-256 Validé</span>
                  </div>
                </div>

              </div>

              {/* Validation Action Trigger & Progress Strip */}
              <div className="bg-[#001733] border-2 border-slate-700 rounded-xl p-5 text-white space-y-4 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#D4AF37]" />
                      <span className="font-bold text-sm font-mono-code text-[#D4AF37] uppercase">
                        Moteur de Comparaison Biométrique & Contrôle des Listes de Surveillance
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 font-mono-code">
                      {currentStepText}
                    </p>
                  </div>

                  <button
                    onClick={handleStartRegistryValidation}
                    disabled={scanState === 'SCANNING'}
                    className="px-6 py-3 bg-[#D4AF37] hover:bg-[#c49f27] disabled:opacity-50 text-slate-950 font-extrabold text-xs font-mono-code rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RefreshCw className={`w-4 h-4 ${scanState === 'SCANNING' ? 'animate-spin' : ''}`} />
                    <span>{scanState === 'SCANNING' ? 'Croisement en cours...' : 'Exécuter Contrôle Registre ONIP'}</span>
                  </button>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
                  <div 
                    className={`h-full transition-all duration-200 ${
                      scanState === 'MATCH_SUCCESS'
                        ? 'bg-emerald-400'
                        : scanState === 'MATCH_FAILED'
                        ? 'bg-rose-500'
                        : scanState === 'FLAGGED_ALERT'
                        ? 'bg-red-600 animate-pulse'
                        : 'bg-gradient-to-r from-blue-500 via-[#D4AF37] to-emerald-400'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* VISUAL AUTHENTICATION RESULT DISPLAY (MATCH / MISMATCH / FLAGGED) */}
              {scanState === 'MATCH_SUCCESS' && (
                <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-6 shadow-md text-emerald-950 animate-fadeIn space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-200 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shrink-0">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono-code font-bold uppercase bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded">
                            AUTHENTIFICATION VALIDE • CONFORME
                          </span>
                          <span className="text-xs font-mono-code text-emerald-700">Score AFIS: {selectedRegistryPersona.facialConcordancePercent}%</span>
                        </div>
                        <h3 className="text-xl font-extrabold text-emerald-900 mt-0.5">
                          CONCORDANCE BIOMÉTRIQUE CERTIFIÉE (MATCH ACCORDÉ)
                        </h3>
                      </div>
                    </div>

                    <div className="px-4 py-2 bg-emerald-100 rounded-xl border border-emerald-300 text-right font-mono-code">
                      <span className="text-[10px] text-emerald-700 block font-semibold">Décision Système :</span>
                      <strong className="text-sm font-bold text-emerald-900">FRANCHISSEMENT AUTORISÉ</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono-code">
                    <div className="bg-white p-3 rounded-lg border border-emerald-200">
                      <span className="text-[10px] text-slate-500 block">Concordance Faciale 3D :</span>
                      <strong className="text-emerald-700 text-sm font-bold">{selectedRegistryPersona.facialConcordancePercent}% (Seuil &gt; 80%)</strong>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-emerald-200">
                      <span className="text-[10px] text-slate-500 block">Minuties Empreintes :</span>
                      <strong className="text-emerald-700 text-sm font-bold">{selectedRegistryPersona.fingerprintMinutiaeScore} / 100 (ISO 19794)</strong>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-emerald-200">
                      <span className="text-[10px] text-slate-500 block">Contrôle INTERPOL SLTD :</span>
                      <strong className="text-emerald-700 text-sm font-bold">AUCUN SIGNALEMENT (CLEAR)</strong>
                    </div>
                  </div>
                </div>
              )}

              {scanState === 'MATCH_FAILED' && (
                <div className="bg-rose-50 border-2 border-rose-500 rounded-2xl p-6 shadow-md text-rose-950 animate-fadeIn space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-rose-200 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shadow-md shrink-0 animate-bounce">
                        <XCircle className="w-7 h-7" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono-code font-bold uppercase bg-rose-200 text-rose-900 px-2 py-0.5 rounded">
                            REJET CRITIQUE • DIVERGENCE BIOMÉTRIQUE
                          </span>
                          <span className="text-xs font-mono-code text-rose-700">Score: {selectedRegistryPersona.facialConcordancePercent}% (Échec)</span>
                        </div>
                        <h3 className="text-xl font-extrabold text-rose-900 mt-0.5">
                          ÉCHEC D'AUTHENTIFICATION (MISMATCH CONSTATÉ)
                        </h3>
                      </div>
                    </div>

                    <div className="px-4 py-2 bg-rose-100 rounded-xl border border-rose-300 text-right font-mono-code">
                      <span className="text-[10px] text-rose-700 block font-semibold">Action Requise :</span>
                      <strong className="text-sm font-bold text-rose-900">ESCORT CONTRÔLE NIVEAU 2</strong>
                    </div>
                  </div>

                  <p className="text-xs bg-white p-3 rounded-lg border border-rose-300 text-rose-900 font-mono-code">
                    {selectedRegistryPersona.discrepancyNote || "Les caractéristiques morphologiques acquises au sas live ne correspondent pas au gabarit officiel du Registre National. Risque d'usurpation d'identité ou titre falsifié."}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono-code">
                    <div className="bg-white p-3 rounded-lg border border-rose-200">
                      <span className="text-[10px] text-slate-500 block">Score Facial Live vs ONIP :</span>
                      <strong className="text-rose-700 text-sm font-bold">{selectedRegistryPersona.facialConcordancePercent}% (Inférieur au seuil 80%)</strong>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-rose-200">
                      <span className="text-[10px] text-slate-500 block">Minuties Dactyloscopiques :</span>
                      <strong className="text-rose-700 text-sm font-bold">{selectedRegistryPersona.fingerprintMinutiaeScore} / 100 (Non Conforme)</strong>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-rose-200">
                      <span className="text-[10px] text-slate-500 block">Protocole Sécurité DGM :</span>
                      <strong className="text-rose-700 text-sm font-bold">BLOCAGE DU SAS AUTOMATIQUE</strong>
                    </div>
                  </div>
                </div>
              )}

              {scanState === 'FLAGGED_ALERT' && (
                <div className="bg-red-50 border-2 border-red-600 rounded-2xl p-6 shadow-xl text-red-950 animate-fadeIn space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-red-300 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-md shrink-0 animate-ping">
                        <AlertOctagon className="w-7 h-7" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono-code font-bold uppercase bg-red-600 text-white px-2.5 py-0.5 rounded animate-pulse">
                            ALERTE INTERPOL • NOTICE ROUGE ACTIVE
                          </span>
                        </div>
                        <h3 className="text-xl font-extrabold text-red-900 mt-0.5">
                          INDIVIDU RECHERCHÉ / INTERDICTION DU TERRITOIRE
                        </h3>
                      </div>
                    </div>

                    <div className="px-4 py-2 bg-red-100 rounded-xl border border-red-400 text-right font-mono-code">
                      <span className="text-[10px] text-red-800 block font-semibold">Consigne Opérationnelle :</span>
                      <strong className="text-sm font-bold text-red-950">INTERPELLATION IMMÉDIATE</strong>
                    </div>
                  </div>

                  <div className="p-3.5 bg-red-100/80 border border-red-300 rounded-xl text-xs font-mono-code text-red-900 space-y-1">
                    <strong>Motif du Signalement au Registre Central :</strong>
                    <p>{selectedRegistryPersona.interpolDetails}</p>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: FINGERPRINT MODALITY */}
          {activeTab === 'fingerprint' && (
            <div className="bg-[#001733] border-2 border-slate-700 rounded-xl p-6 text-white text-center space-y-4">
              <div className="relative w-48 h-56 mx-auto rounded-2xl border-2 border-dashed border-[#D4AF37]/60 bg-slate-950 flex items-center justify-center overflow-hidden shadow-2xl p-4">
                <svg viewBox="0 0 100 120" className="w-full h-full text-emerald-500/80 stroke-current fill-none stroke-[1.4]">
                  <path d="M50 15 C 35 15, 20 25, 20 45 C 20 65, 30 95, 50 110" opacity="0.8" />
                  <path d="M50 22 C 38 22, 28 30, 28 45 C 28 62, 36 88, 50 102" opacity="0.85" />
                  <path d="M50 29 C 42 29, 36 35, 36 45 C 36 58, 42 80, 50 94" opacity="0.9" />
                  <path d="M50 36 C 45 36, 42 40, 42 45 C 42 54, 46 72, 50 86" opacity="0.95" />
                  <path d="M50 15 C 65 15, 80 25, 80 45 C 80 65, 70 95, 50 110" opacity="0.8" />
                  <path d="M50 22 C 62 22, 72 30, 72 45 C 72 62, 64 88, 50 102" opacity="0.85" />
                  <path d="M50 29 C 58 29, 64 35, 64 45 C 64 58, 58 80, 50 94" opacity="0.9" />
                </svg>
              </div>
              <p className="text-xs text-slate-300 font-mono-code">Capteur Dactyloscopique FBI IAFIS IQS 1000 DPI • Algorithme ISO/IEC 19794-2</p>
            </div>
          )}

          {/* TAB 3: RETINAL MODALITY */}
          {activeTab === 'retinal' && (
            <div className="bg-[#001733] border-2 border-slate-700 rounded-xl p-6 text-white text-center space-y-4">
              <div className="relative w-52 h-52 mx-auto rounded-full border-2 border-dashed border-[#D4AF37] bg-slate-950 flex items-center justify-center overflow-hidden shadow-2xl p-2">
                <div className="absolute w-[85%] h-[85%] border border-cyan-500/30 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
                <div className="absolute w-[60%] h-[60%] border border-cyan-400/50 rounded-full" />
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-ping" />
              </div>
              <p className="text-xs text-slate-300 font-mono-code">Caméra Infrarouge Proche (NIR) • Analyse Cryptes & Furrows de l'Iris</p>
            </div>
          )}

          {/* TAB 4: FACIAL 3D MODALITY */}
          {activeTab === 'facial' && (
            <div className="bg-[#001733] border-2 border-slate-700 rounded-xl p-6 text-white text-center space-y-4">
              <div className="relative w-48 h-56 mx-auto rounded-xl border-2 border-emerald-500/50 bg-slate-950 flex items-center justify-center overflow-hidden shadow-2xl p-3">
                <div className="relative w-36 h-44 rounded-full border border-emerald-400/40 flex flex-col items-center justify-around p-2">
                  <div className="flex justify-between w-20 pt-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="w-1.5 h-4 bg-emerald-400/80 rounded" />
                  <div className="w-12 h-1 bg-emerald-400/80 rounded-full" />
                </div>
              </div>
              <p className="text-xs text-slate-300 font-mono-code">Cartographie 3D des 68 Points Clés & Détection de Vivacité Anti-Spoofing</p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-3.5 bg-slate-100 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 font-mono-code">
          <span>POSTE BIOMÉTRIQUE : KINSHASA N'DJILI TERMINAL 1 • SAS E-GATE 02 • SOUVERAINETÉ DGM</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded font-bold transition cursor-pointer"
          >
            Fermer le Module
          </button>
        </div>

      </div>
    </div>
  );
};
