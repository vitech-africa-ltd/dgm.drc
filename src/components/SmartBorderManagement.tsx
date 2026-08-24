import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Truck, 
  FileSearch, 
  QrCode, 
  Activity, 
  ScanFace, 
  KeyRound, 
  Network, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  Workflow, 
  Plane,
  Car,
  Lock,
  Radar,
  Camera,
  Scan,
  Radio,
  Eye,
  Crosshair,
  AlertTriangle,
  Zap,
  Flame,
  Search,
  Sparkles,
  RefreshCw,
  Dog,
  ShieldAlert,
  Compass,
  Sliders,
  Check
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../locales/translations';
import { 
  borderRadarUnits, 
  borderCameraUnits, 
  borderScannerUnits, 
  infraredSensorZones, 
  canineK9Brigade, 
  fraudPreventionStats 
} from '../data/securitySystemsData';
import { IntelligentCameraSurveillance } from './IntelligentCameraSurveillance';
import { CanineUnitManagement } from './CanineUnitManagement';
import { BorderRadarPanel } from './BorderRadarPanel';
import { BiometricVerificationModal } from './BiometricVerificationModal';

interface SmartBorderManagementProps {
  currentLang: Language;
}

export const SmartBorderManagement: React.FC<SmartBorderManagementProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const [activeTab, setActiveTab] = useState<'radars' | 'cameras' | 'scanners' | 'infrared' | 'canine' | 'egates'>('radars');
  const [isBiometricModalOpen, setIsBiometricModalOpen] = useState(false);

  // Interactive states for simulations
  const [selectedRadar, setSelectedRadar] = useState(borderRadarUnits[0]);
  const [selectedCamera, setSelectedCamera] = useState(borderCameraUnits[0]);
  const [cameraThermalMode, setCameraThermalMode] = useState(false);
  const [selectedScanner, setSelectedScanner] = useState(borderScannerUnits[0]);
  const [scannerXrayFilter, setScannerXrayFilter] = useState<'normal' | 'organic' | 'inorganic'>('normal');
  const [selectedInfrared, setSelectedInfrared] = useState(infraredSensorZones[0]);
  const [isInfraredTripped, setIsInfraredTripped] = useState(false);
  const [selectedK9, setSelectedK9] = useState(canineK9Brigade[0]);
  const [k9SearchActive, setK9SearchActive] = useState(false);

  // Radar sweep animation angle
  const [radarAngle, setRadarAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle(prev => (prev + 3) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleTriggerInfraredTest = () => {
    setIsInfraredTripped(true);
    setTimeout(() => {
      setIsInfraredTripped(false);
    }, 3500);
  };

  const handleStartK9Search = () => {
    setK9SearchActive(true);
    setTimeout(() => {
      setK9SearchActive(false);
    }, 2800);
  };

  return (
    <section id="smart-border" className="py-16 bg-[#001733] text-white border-b border-slate-800 relative overflow-hidden text-left">
      
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold uppercase tracking-wider font-mono-code">
            <Radio className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            <span>SYSTÈME NATIONAL C4ISR • SÉCURITÉ & ANTI-FRAUDE DES FRONTIÈRES</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Dispositif Intégré de Sécurisation des Frontières & Anti-Fraude
          </h2>

          <p className="text-sm sm:text-base text-slate-300">
            Radars de surveillance 3D, caméras thermiques à intelligence artificielle, scanners haute résolution, barrières infrarouges périmétriques et brigade canine spécialisée (K9).
          </p>
        </div>

        {/* Global Security Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          <div className="bg-[#002147]/80 border border-blue-800/60 p-3 rounded-lg text-center backdrop-blur-xs">
            <span className="text-[10px] text-slate-300 font-mono-code block">INTERCEPTIONS FRAUDE</span>
            <span className="text-lg sm:text-xl font-extrabold text-emerald-400 font-mono-code">
              {fraudPreventionStats.interceptionsThisYear}
            </span>
            <span className="text-[9px] text-emerald-300 block">Dossiers 2026</span>
          </div>

          <div className="bg-[#002147]/80 border border-blue-800/60 p-3 rounded-lg text-center backdrop-blur-xs">
            <span className="text-[10px] text-slate-300 font-mono-code block">TAUX DE FRAUDE</span>
            <span className="text-lg sm:text-xl font-extrabold text-[#D4AF37] font-mono-code">
              {fraudPreventionStats.fraudAttemptRatePercent}%
            </span>
            <span className="text-[9px] text-slate-400 block">&lt; 0.15% Tolérance Zéro</span>
          </div>

          <div className="bg-[#002147]/80 border border-blue-800/60 p-3 rounded-lg text-center backdrop-blur-xs">
            <span className="text-[10px] text-slate-300 font-mono-code block">CROISEMENT INTERPOL</span>
            <span className="text-lg sm:text-xl font-extrabold text-blue-300 font-mono-code">
              {fraudPreventionStats.interpolHitsCleared}
            </span>
            <span className="text-[9px] text-blue-200 block">Alertes SLTD Levées</span>
          </div>

          <div className="bg-[#002147]/80 border border-blue-800/60 p-3 rounded-lg text-center backdrop-blur-xs">
            <span className="text-[10px] text-slate-300 font-mono-code block">INSPECTIONS SCANNERS</span>
            <span className="text-lg sm:text-xl font-extrabold text-white font-mono-code">
              84.2K
            </span>
            <span className="text-[9px] text-slate-300 block">Conteneurs & Bagages</span>
          </div>

          <div className="bg-[#002147]/80 border border-blue-800/60 p-3 rounded-lg text-center backdrop-blur-xs">
            <span className="text-[10px] text-slate-300 font-mono-code block">BRIGADE CANINE K9</span>
            <span className="text-lg sm:text-xl font-extrabold text-yellow-400 font-mono-code">
              14.2K
            </span>
            <span className="text-[9px] text-yellow-200 block">Fouilles Réalisées</span>
          </div>

          <div className="bg-[#002147]/80 border border-blue-800/60 p-3 rounded-lg text-center backdrop-blur-xs">
            <span className="text-[10px] text-slate-300 font-mono-code block">DISPONIBILITÉ RÉSEAU</span>
            <span className="text-lg sm:text-xl font-extrabold text-emerald-400 font-mono-code">
              99.99%
            </span>
            <span className="text-[9px] text-emerald-300 block">Opérationnel 24/7</span>
          </div>
        </div>

        {/* Interactive Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-700 pb-3 mb-8">
          <button
            onClick={() => setActiveTab('radars')}
            className={`px-4 py-2.5 rounded-lg font-bold text-xs flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'radars'
                ? 'bg-[#D4AF37] text-[#002147] shadow-lg font-extrabold'
                : 'bg-[#002147] text-slate-300 hover:bg-[#002d5f] hover:text-white border border-slate-700'
            }`}
          >
            <Radar className="w-4 h-4" />
            <span>Radars de Surveillance 3D</span>
          </button>

          <button
            onClick={() => setActiveTab('cameras')}
            className={`px-4 py-2.5 rounded-lg font-bold text-xs flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'cameras'
                ? 'bg-[#D4AF37] text-[#002147] shadow-lg font-extrabold'
                : 'bg-[#002147] text-slate-300 hover:bg-[#002d5f] hover:text-white border border-slate-700'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Caméras Thermiques & IA Vision</span>
          </button>

          <button
            onClick={() => setActiveTab('scanners')}
            className={`px-4 py-2.5 rounded-lg font-bold text-xs flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'scanners'
                ? 'bg-[#D4AF37] text-[#002147] shadow-lg font-extrabold'
                : 'bg-[#002147] text-slate-300 hover:bg-[#002d5f] hover:text-white border border-slate-700'
            }`}
          >
            <Scan className="w-4 h-4" />
            <span>Scanners Rayons X & Conteneurs</span>
          </button>

          <button
            onClick={() => setActiveTab('infrared')}
            className={`px-4 py-2.5 rounded-lg font-bold text-xs flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'infrared'
                ? 'bg-[#D4AF37] text-[#002147] shadow-lg font-extrabold'
                : 'bg-[#002147] text-slate-300 hover:bg-[#002d5f] hover:text-white border border-slate-700'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Rayons Infrarouges & Capteurs Sismiques</span>
          </button>

          <button
            onClick={() => setActiveTab('canine')}
            className={`px-4 py-2.5 rounded-lg font-bold text-xs flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'canine'
                ? 'bg-[#D4AF37] text-[#002147] shadow-lg font-extrabold'
                : 'bg-[#002147] text-slate-300 hover:bg-[#002d5f] hover:text-white border border-slate-700'
            }`}
          >
            <Dog className="w-4 h-4" />
            <span>Brigade Canine DGM (K9)</span>
          </button>

          <button
            onClick={() => setActiveTab('egates')}
            className={`px-4 py-2.5 rounded-lg font-bold text-xs flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'egates'
                ? 'bg-[#D4AF37] text-[#002147] shadow-lg font-extrabold'
                : 'bg-[#002147] text-slate-300 hover:bg-[#002d5f] hover:text-white border border-slate-700'
            }`}
          >
            <ScanFace className="w-4 h-4" />
            <span>Sas Biométriques E-Gates & INTERPOL</span>
          </button>
        </div>

        {/* TAB 1: RADAR SURVEILLANCE */}
        {activeTab === 'radars' && (
          <div className="space-y-6">
            <BorderRadarPanel currentLang={currentLang} />
          </div>
        )}

        {/* TAB 2: AI CAMERAS & THERMAL NIGHT VISION */}
        {activeTab === 'cameras' && (
          <div className="space-y-6">
            <IntelligentCameraSurveillance currentLang={currentLang} />
          </div>
        )}

        {/* TAB 3: X-RAY CARGO & BAGGAGE SCANNERS */}
        {activeTab === 'scanners' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Scanner Selector */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-bold font-mono-code text-[#D4AF37] uppercase tracking-wider mb-1">
                Portiques Rayons X & Rétrodiffusion Fret/Bagages :
              </div>
              {borderScannerUnits.map((scanner) => {
                const isSelected = selectedScanner.id === scanner.id;
                return (
                  <div
                    key={scanner.id}
                    onClick={() => setSelectedScanner(scanner)}
                    className={`p-3.5 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-950 border-[#D4AF37] shadow-md'
                        : 'bg-[#002147]/70 hover:bg-[#002b5c] border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono-code font-bold text-[#D4AF37]">
                        {scanner.id}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded font-mono-code font-bold bg-emerald-950 text-emerald-400 border border-emerald-700">
                        {scanner.status}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-white mt-1">
                      {scanner.name}
                    </h4>

                    <div className="text-xs text-slate-400 mt-1">
                      {scanner.location}
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-300 mt-2 pt-2 border-t border-slate-700/60 font-mono-code">
                      <span>Pénétration Acier : <strong>{scanner.penetrationSteelMm} mm</strong></span>
                      <span>Cadence : <strong>{scanner.throughputPerHour}/h</strong></span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right X-Ray Inspector Simulator */}
            <div className="lg:col-span-7 bg-[#001f3f] border-2 border-[#D4AF37]/50 rounded-xl p-5 shadow-2xl">
              
              <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Scan className="w-5 h-5 text-[#D4AF37]" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono-code">
                      POSTE D'INSPECTION RADIOSCOPIQUE : {selectedScanner.name}
                    </h3>
                    <div className="text-[10px] text-slate-300 font-mono-code">
                      Inspections du jour : {selectedScanner.inspectedToday} • Anomalies détectées : {selectedScanner.anomaliesDetectedToday}
                    </div>
                  </div>
                </div>

                {/* Filter Buttons */}
                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded border border-slate-700">
                  <button
                    onClick={() => setScannerXrayFilter('normal')}
                    className={`px-2 py-1 rounded text-[10px] font-mono-code font-bold transition cursor-pointer ${
                      scannerXrayFilter === 'normal' ? 'bg-[#D4AF37] text-slate-950' : 'text-slate-300'
                    }`}
                  >
                    RX Standard
                  </button>
                  <button
                    onClick={() => setScannerXrayFilter('organic')}
                    className={`px-2 py-1 rounded text-[10px] font-mono-code font-bold transition cursor-pointer ${
                      scannerXrayFilter === 'organic' ? 'bg-orange-500 text-white' : 'text-slate-300'
                    }`}
                  >
                    Organique (Orange)
                  </button>
                  <button
                    onClick={() => setScannerXrayFilter('inorganic')}
                    className={`px-2 py-1 rounded text-[10px] font-mono-code font-bold transition cursor-pointer ${
                      scannerXrayFilter === 'inorganic' ? 'bg-blue-600 text-white' : 'text-slate-300'
                    }`}
                  >
                    Métallique (Bleu)
                  </button>
                </div>
              </div>

              {/* Graphic X-Ray Scanning Simulator Box */}
              <div className={`relative w-full aspect-video max-h-[300px] rounded-lg border-2 overflow-hidden flex items-center justify-center p-4 transition-all ${
                scannerXrayFilter === 'organic'
                  ? 'bg-gradient-to-r from-orange-950 via-amber-900 to-orange-950 border-orange-500'
                  : scannerXrayFilter === 'inorganic'
                  ? 'bg-gradient-to-r from-blue-950 via-cyan-950 to-blue-950 border-cyan-400'
                  : 'bg-gradient-to-r from-slate-950 via-teal-950 to-slate-950 border-teal-500'
              }`}>
                
                {/* Vertical Laser Scan Beam */}
                <div className="absolute inset-y-0 w-1 bg-red-500 shadow-[0_0_15px_#ef4444] animate-ping" />

                {/* Cargo Contours */}
                <div className="w-[85%] h-[75%] border-2 border-dashed border-white/40 rounded flex items-center justify-around p-4 relative">
                  
                  <div className={`w-20 h-24 rounded border flex flex-col items-center justify-center text-center p-1 ${
                    scannerXrayFilter === 'organic' ? 'bg-orange-500/60 border-orange-300 text-orange-100' : 'bg-slate-800/80 border-slate-600 text-slate-300'
                  }`}>
                    <span className="text-[9px] font-mono-code font-bold">MATIÈRE ORGANIQUE</span>
                    <span className="text-[8px] font-mono-code text-slate-200 mt-1">Densité Z=7.4</span>
                  </div>

                  <div className={`w-24 h-28 rounded border flex flex-col items-center justify-center text-center p-1 ${
                    scannerXrayFilter === 'inorganic' ? 'bg-cyan-500/60 border-cyan-300 text-cyan-100' : 'bg-slate-800/80 border-slate-600 text-slate-300'
                  }`}>
                    <span className="text-[9px] font-mono-code font-bold">MÉTAUX & BLINDAGE</span>
                    <span className="text-[8px] font-mono-code text-slate-200 mt-1">Acier Z=26</span>
                  </div>

                  <div className="w-16 h-16 rounded-full border border-emerald-400/80 bg-emerald-500/30 flex items-center justify-center text-center p-1">
                    <Check className="w-6 h-6 text-emerald-300" />
                  </div>

                </div>

                <div className="absolute bottom-2 left-2 text-[10px] font-mono-code bg-black/80 px-2 py-1 rounded text-emerald-400 border border-emerald-800">
                  STATUT : CONFORME (Aucune marchandise prohibée ou dissimulée)
                </div>
              </div>

              {/* Certified Standards */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-700 text-xs">
                <span className="text-slate-400 font-mono-code">Normes & Sécurité Radiologique :</span>
                <div className="flex gap-2">
                  {selectedScanner.certifiedStandards.map((std, idx) => (
                    <span key={idx} className="bg-[#001733] px-2.5 py-1 rounded text-[10px] font-mono-code text-[#D4AF37] border border-blue-800">
                      {std}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 4: INFRARED BEAMS & SEISMIC SENSORS */}
        {activeTab === 'infrared' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Sensor Zone List */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-bold font-mono-code text-[#D4AF37] uppercase tracking-wider mb-1">
                Secteurs de Barrières Infrarouges & Capteurs Sismiques :
              </div>
              {infraredSensorZones.map((zone) => {
                const isSelected = selectedInfrared.id === zone.id;
                return (
                  <div
                    key={zone.id}
                    onClick={() => setSelectedInfrared(zone)}
                    className={`p-3.5 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-950 border-[#D4AF37] shadow-md'
                        : 'bg-[#002147]/70 hover:bg-[#002b5c] border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono-code font-bold text-[#D4AF37]">
                        {zone.id}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-mono-code font-bold ${
                        isInfraredTripped && isSelected
                          ? 'bg-red-950 text-red-400 border border-red-500 animate-pulse'
                          : 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                      }`}>
                        {isInfraredTripped && isSelected ? 'INTRUSION DÉTECTÉE' : zone.status}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-white mt-1">
                      {zone.sectorName}
                    </h4>

                    <div className="text-xs text-slate-400 mt-1">
                      {zone.borderPost}
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-300 mt-2 pt-2 border-t border-slate-700/60 font-mono-code">
                      <span>Longueur : <strong>{zone.lengthMeters} m</strong></span>
                      <span>Technologie : <strong>{zone.beamType}</strong></span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Interactive Tripwire Simulator */}
            <div className="lg:col-span-7 bg-[#001f3f] border-2 border-[#D4AF37]/50 rounded-xl p-5 shadow-2xl">
              
              <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-red-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono-code">
                      SURVEILLANCE PÉRIMÉTRIQUE VIRTUELLE : {selectedInfrared.sectorName}
                    </h3>
                    <div className="text-[10px] text-slate-300 font-mono-code">
                      Temps de réponse: {selectedInfrared.responseTimeMs} ms • Taux fausses alarmes: {selectedInfrared.falseAlarmRate}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleTriggerInfraredTest}
                  disabled={isInfraredTripped}
                  className="px-3 py-1.5 bg-red-700 hover:bg-red-800 disabled:opacity-50 text-white rounded text-xs font-bold font-mono-code transition cursor-pointer flex items-center gap-1.5 shadow-md"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Tester Coupure de Faisceau</span>
                </button>
              </div>

              {/* Visual Infrared Beam Matrix */}
              <div className={`relative w-full aspect-video max-h-[300px] rounded-lg border-2 overflow-hidden flex flex-col justify-around p-6 transition-all ${
                isInfraredTripped ? 'bg-red-950/80 border-red-500 animate-pulse' : 'bg-slate-950 border-slate-700'
              }`}>
                
                {/* 4 Active Infrared Laser Tripwire Beams */}
                {[1, 2, 3, 4].map((beam) => (
                  <div key={beam} className="relative flex items-center justify-between">
                    <div className="w-3.5 h-3.5 rounded bg-red-600 border border-white shadow-[0_0_8px_#ef4444]" />
                    
                    <div className={`flex-1 h-0.5 mx-2 ${
                      isInfraredTripped 
                        ? 'bg-red-500 shadow-[0_0_12px_#ef4444] animate-ping' 
                        : 'bg-gradient-to-r from-red-600 via-red-400 to-red-600 shadow-[0_0_6px_#ef4444]'
                    }`} />

                    <div className="w-3.5 h-3.5 rounded bg-red-600 border border-white shadow-[0_0_8px_#ef4444]" />
                  </div>
                ))}

                {isInfraredTripped ? (
                  <div className="absolute inset-0 bg-red-900/60 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center">
                    <AlertTriangle className="w-12 h-12 text-yellow-400 animate-bounce mb-2" />
                    <span className="text-base font-extrabold text-white font-mono-code uppercase tracking-wider">
                      ALERTE FRANCHISSEMENT DE FAISCEAU INFRAROUGE
                    </span>
                    <span className="text-xs text-yellow-200 font-mono-code mt-1">
                      Asservissement automatique des caméras thermiques PTZ et envoi patrouille d'intervention
                    </span>
                  </div>
                ) : (
                  <div className="absolute bottom-2 left-2 text-[10px] font-mono-code bg-black/80 px-2 py-1 rounded text-emerald-400 border border-emerald-800">
                    FAISCEAUX INTACTS : 4/4 ACTIFS • SÉCURITÉ PÉRIMÉTRIQUE TOTALE
                  </div>
                )}
              </div>

              <div className="mt-4 p-3 bg-blue-950 border border-blue-900 rounded-lg text-xs text-slate-200">
                <span className="font-bold text-[#D4AF37] block font-mono-code mb-1">Protection Anti-Fraude Transfrontalière :</span>
                Les barrières infrarouges et câbles sismiques enterrés couvrent les zones non clôturées pour empêcher tout contournement clandestin des guichets de dédouanement et d'immigration légale.
              </div>

            </div>

          </div>
        )}

        {/* TAB 5: CANINE K9 BRIGADE */}
        {activeTab === 'canine' && (
          <div className="space-y-6">
            <CanineUnitManagement currentLang={currentLang} />
          </div>
        )}

        {/* TAB 6: E-GATES & INTERPOL INTEROPERABILITY */}
        {activeTab === 'egates' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              <div className="lg:col-span-6 space-y-4">
                <div className="bg-[#002147] border border-blue-800 p-5 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-sm uppercase font-mono-code">
                    <ScanFace className="w-5 h-5" />
                    <span>Sas Biométriques Automatisés (E-Gates)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Sas de contrôle automatisé de frontière équipés de caméras optiques haute vitesse et de lecteurs sans contact pour passeports électroniques conformes aux standards de l'OACI (Doc 9303).
                  </p>
                  <div className="space-y-2 pt-1 text-xs">
                    <div className="flex items-start gap-2 bg-[#001733] p-2.5 rounded border border-blue-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Vérification de la signature cryptographique du pays émetteur (PKD OACI)</span>
                    </div>
                    <div className="flex items-start gap-2 bg-[#001733] p-2.5 rounded border border-blue-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Algorithme de détection de vivacité faciale (Anti-usurpation 3D)</span>
                    </div>
                    <div className="flex items-start gap-2 bg-[#001733] p-2.5 rounded border border-blue-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Délai de traitement moyen : <strong>22 secondes par passager</strong></span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setIsBiometricModalOpen(true)}
                      className="w-full py-2.5 bg-[#D4AF37] hover:bg-[#c49f27] text-slate-950 font-extrabold text-xs rounded-lg font-mono-code flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
                    >
                      <ScanFace className="w-4 h-4" />
                      <span>Tester Démonstrateur Sas Biométrique OACI</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="bg-[#002147] border border-blue-800 p-5 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-sm uppercase font-mono-code">
                    <Network className="w-5 h-5" />
                    <span>Interopérabilité INTERPOL I-24/7 & AFIS National</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Connexion chiffrée directe avec le réseau international d'INTERPOL pour la vérification instantanée des documents perdus ou volés (base SLTD) et des notices d'interdiction judiciaire.
                  </p>
                  <div className="space-y-2 pt-1 text-xs">
                    <div className="flex items-start gap-2 bg-[#001733] p-2.5 rounded border border-blue-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Interrogation automatique et silencieuse en moins de 400 millisecondes</span>
                    </div>
                    <div className="flex items-start gap-2 bg-[#001733] p-2.5 rounded border border-blue-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Alerte instantanée transmise aux officiers de permanence en cas de correspondance</span>
                    </div>
                    <div className="flex items-start gap-2 bg-[#001733] p-2.5 rounded border border-blue-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Journalisation inaltérable et horodatée sur le registre souverain DGM</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Biometric Verification Modal */}
      <BiometricVerificationModal
        isOpen={isBiometricModalOpen}
        onClose={() => setIsBiometricModalOpen(false)}
        targetApplicantName="KABONGO TSHILOMBO Jean-Luc"
        targetPassportNumber="OP-982341-CD"
        targetReference="DGM-2026-8849-CD"
        currentLang={currentLang}
      />
    </section>
  );
};
