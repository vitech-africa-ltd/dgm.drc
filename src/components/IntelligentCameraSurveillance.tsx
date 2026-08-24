import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  Eye, 
  Flame, 
  Sun, 
  Moon, 
  Maximize2, 
  Grid, 
  Crosshair, 
  ZoomIn, 
  ZoomOut, 
  Sliders, 
  Activity, 
  AlertTriangle, 
  ShieldCheck, 
  Radio, 
  Layers, 
  RefreshCw, 
  Download, 
  Video, 
  VideoOff,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check
} from 'lucide-react';
import { Language } from '../types';

export type NightVisionMode = 'standard' | 'infrared_thermal' | 'infrared_white_hot' | 'infrared_green_nvg';

interface CameraFeedZone {
  id: string;
  name: string;
  location: string;
  resolution: string;
  fps: number;
  zoomMax: string;
  azimuth: string;
  tilt: string;
  lux: number;
  detectedObjects: {
    label: string;
    confidence: number;
    box: { top: string; left: string; width: string; height: string };
    type: 'person' | 'vehicle' | 'boat' | 'cargo' | 'face';
  }[];
  nightRiskLevel: 'BASSE' | 'MOYENNE' | 'ÉLEVÉE';
  status: 'ONLINE' | 'PATROL_AUTO' | 'ALERTE_MOUVEMENT';
}

const cameraFeedZones: CameraFeedZone[] = [
  {
    id: 'CAM-KAS-01-PTZ',
    name: 'Corridor Fret RN1 & Plateforme Poids Lourds',
    location: 'Kasumbalesa (Haut-Katanga / Frontière Zambie)',
    resolution: '4K Ultra-HD (3840x2160)',
    fps: 60,
    zoomMax: '45x Optique',
    azimuth: '184° SUD',
    tilt: '-12°',
    lux: 0.02,
    detectedObjects: [
      { label: 'Semi-Remorque ZM-8812 (LAPI Validé)', confidence: 99.2, box: { top: '38%', left: '20%', width: '38%', height: '42%' }, type: 'vehicle' },
      { label: 'Chauffeur / Déclarant Douane', confidence: 97.8, box: { top: '50%', left: '62%', width: '12%', height: '30%' }, type: 'person' },
      { label: 'Conteneur Plombé ISO 40ft', confidence: 99.6, box: { top: '25%', left: '22%', width: '34%', height: '24%' }, type: 'cargo' }
    ],
    nightRiskLevel: 'MOYENNE',
    status: 'ONLINE'
  },
  {
    id: 'CAM-FIH-03-EGM',
    name: 'Sas Biométriques E-Gates & Débarquement',
    location: 'Kinshasa (Aéroport International de N\'Djili)',
    resolution: '4K Ultra-HD OACI 9303',
    fps: 60,
    zoomMax: '20x Optique',
    azimuth: '045° NORD-EST',
    tilt: '-05°',
    lux: 150.0,
    detectedObjects: [
      { label: 'Passager E-Gate 02 (Face Match 99.4%)', confidence: 99.4, box: { top: '22%', left: '35%', width: '28%', height: '52%' }, type: 'face' },
      { label: 'Officier Superviseur DGM', confidence: 98.9, box: { top: '30%', left: '72%', width: '15%', height: '45%' }, type: 'person' }
    ],
    nightRiskLevel: 'BASSE',
    status: 'ONLINE'
  },
  {
    id: 'CAM-BNG-02-FLV',
    name: 'Embarcadère Fluvial & Chenal Congo River',
    location: 'Kinshasa (Beach Ngobila / Pool Malebo)',
    resolution: 'QHD FLIR Optronique',
    fps: 50,
    zoomMax: '35x Optique',
    azimuth: '312° NORD-OUEST',
    tilt: '-08°',
    lux: 0.005,
    detectedObjects: [
      { label: 'Navette Fluviale Rapide (AIS Match OK)', confidence: 98.1, box: { top: '42%', left: '15%', width: '45%', height: '35%' }, type: 'boat' },
      { label: 'Embarcation Mineure Rivière', confidence: 94.5, box: { top: '28%', left: '68%', width: '22%', height: '20%' }, type: 'boat' }
    ],
    nightRiskLevel: 'ÉLEVÉE',
    status: 'ALERTE_MOUVEMENT'
  },
  {
    id: 'CAM-GOM-04-GBR',
    name: 'Couloir Transfrontalier Grande Barrière',
    location: 'Goma (Nord-Kivu / Frontière Rwanda)',
    resolution: '4K Ultra-HD Vision Nocturne',
    fps: 60,
    zoomMax: '30x Optique',
    azimuth: '092° EST',
    tilt: '-15°',
    lux: 0.08,
    detectedObjects: [
      { label: 'Flux Piétonnier Transfrontalier', confidence: 99.1, box: { top: '35%', left: '25%', width: '30%', height: '45%' }, type: 'person' },
      { label: 'Véhicule Léger Transit', confidence: 97.4, box: { top: '48%', left: '60%', width: '26%', height: '32%' }, type: 'vehicle' }
    ],
    nightRiskLevel: 'MOYENNE',
    status: 'ONLINE'
  },
  {
    id: 'CAM-MAT-05-PRT',
    name: 'Parc Conteneurs & Voie Ferrée Maritime',
    location: 'Matadi (Kongo-Central / Port Autonome)',
    resolution: '4K Ultra-HD Thermique',
    fps: 60,
    zoomMax: '40x Optique',
    azimuth: '220° SUD-OUEST',
    tilt: '-20°',
    lux: 0.01,
    detectedObjects: [
      { label: 'Grue Portique & Conteneurs Dangereux', confidence: 99.8, box: { top: '15%', left: '30%', width: '40%', height: '55%' }, type: 'cargo' },
      { label: 'Patrouille Cynophile K9', confidence: 98.2, box: { top: '65%', left: '12%', width: '16%', height: '24%' }, type: 'person' }
    ],
    nightRiskLevel: 'BASSE',
    status: 'ONLINE'
  },
  {
    id: 'CAM-RUZ-06-BRG',
    name: 'Pont Frontière Ruzizi II & Clôture Infrarouge',
    location: 'Bukavu (Sud-Kivu / Frontière Ruzizi)',
    resolution: '4K Ultra-HD Vision Longue Portée',
    fps: 50,
    zoomMax: '30x Optique',
    azimuth: '145° SUD-EST',
    tilt: '-10°',
    lux: 0.03,
    detectedObjects: [
      { label: 'Passerelle Contrôle Frontalier', confidence: 99.0, box: { top: '30%', left: '20%', width: '50%', height: '40%' }, type: 'person' }
    ],
    nightRiskLevel: 'MOYENNE',
    status: 'ONLINE'
  }
];

export const IntelligentCameraSurveillance: React.FC<{ currentLang?: Language }> = ({ currentLang = 'fr' }) => {
  const [selectedZone, setSelectedZone] = useState<CameraFeedZone>(cameraFeedZones[0]);
  const [nightVisionMode, setNightVisionMode] = useState<NightVisionMode>('standard');
  const [viewLayout, setViewLayout] = useState<'single' | 'grid'>('single');
  const [digitalZoomLevel, setDigitalZoomLevel] = useState<number>(1);
  const [aiTrackingEnabled, setAiTrackingEnabled] = useState<boolean>(true);
  const [isAlertBlinking, setIsAlertBlinking] = useState<boolean>(false);
  const [ptzPan, setPtzPan] = useState<number>(0);
  const [ptzTilt, setPtzTilt] = useState<number>(0);
  const [snapshotTaken, setSnapshotTaken] = useState<string | null>(null);

  // Live timestamp clock
  const [currentTimestamp, setCurrentTimestamp] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTimestamp(now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePtzAdjust = (deltaPan: number, deltaTilt: number) => {
    setPtzPan(prev => Math.max(-45, Math.min(45, prev + deltaPan)));
    setPtzTilt(prev => Math.max(-25, Math.min(25, prev + deltaTilt)));
  };

  const handleTriggerMotionAlert = () => {
    setIsAlertBlinking(true);
    setTimeout(() => setIsAlertBlinking(false), 4000);
  };

  const handleTakeSnapshot = () => {
    setSnapshotTaken(`SNAPSHOT-${selectedZone.id}-${Date.now().toString().slice(-6)}.PNG`);
    setTimeout(() => setSnapshotTaken(null), 3500);
  };

  // Helper CSS theme classes for Night-Vision Modes
  const getNightVisionStyling = (mode: NightVisionMode) => {
    switch (mode) {
      case 'infrared_thermal':
        return {
          containerClass: 'bg-gradient-to-br from-[#1a0033] via-[#800080] to-[#ff6600] text-yellow-300',
          overlayClass: 'mix-blend-color-dodge opacity-90',
          themeLabel: 'THERMIQUE FLIR (IRONBOW)',
          badgeColor: 'bg-purple-900/90 text-yellow-300 border-yellow-400'
        };
      case 'infrared_white_hot':
        return {
          containerClass: 'bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white contrast-150',
          overlayClass: 'grayscale contrast-200',
          themeLabel: 'INFRAROUGE WHITE-HOT',
          badgeColor: 'bg-slate-800 text-white border-slate-400'
        };
      case 'infrared_green_nvg':
        return {
          containerClass: 'bg-[#001a00] text-emerald-400 [box-shadow:inset_0_0_80px_#052e16]',
          overlayClass: 'hue-rotate-90 brightness-125',
          themeLabel: 'VISION NOCTURNE PHOSPHORE VERT',
          badgeColor: 'bg-emerald-950 text-emerald-300 border-emerald-500'
        };
      case 'standard':
      default:
        return {
          containerClass: 'bg-[#001733] text-slate-100',
          overlayClass: '',
          themeLabel: 'OPTIQUE COULEUR RGB',
          badgeColor: 'bg-blue-950 text-blue-300 border-blue-600'
        };
    }
  };

  const currentTheme = getNightVisionStyling(nightVisionMode);

  return (
    <div className="space-y-6 text-left">
      
      {/* Widget Header Banner */}
      <div className="bg-[#002147] p-5 rounded-xl border border-blue-900 shadow-md text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-blue-950/80 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-mono-code font-bold uppercase">
            <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>SYSTÈME DE VIDÉO-SURVEILLANCE INTELLIGENTE DGM (AI VISION MATRIX)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            Surveillance Vidéo des Postes Frontières & Mode Infrarouge
          </h3>
          <p className="text-xs text-slate-300">
            Flux vidéo en direct avec bascule Infrarouge/Thermique, identification des flux et suivi automatique d'objets (LAPI & Reconnaissance Faciale).
          </p>
        </div>

        {/* Night-Vision Mode Toggle Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/80 p-1.5 rounded-lg border border-slate-700">
          <button
            onClick={() => setNightVisionMode('standard')}
            className={`px-3 py-1.5 rounded text-xs font-bold font-mono-code flex items-center gap-1.5 transition cursor-pointer ${
              nightVisionMode === 'standard'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-yellow-400" />
            <span>Optique RGB</span>
          </button>

          <button
            onClick={() => setNightVisionMode('infrared_thermal')}
            className={`px-3 py-1.5 rounded text-xs font-bold font-mono-code flex items-center gap-1.5 transition cursor-pointer ${
              nightVisionMode === 'infrared_thermal'
                ? 'bg-purple-700 text-yellow-300 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Thermique IR</span>
          </button>

          <button
            onClick={() => setNightVisionMode('infrared_green_nvg')}
            className={`px-3 py-1.5 rounded text-xs font-bold font-mono-code flex items-center gap-1.5 transition cursor-pointer ${
              nightVisionMode === 'infrared_green_nvg'
                ? 'bg-emerald-700 text-emerald-100 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Moon className="w-3.5 h-3.5 text-emerald-400" />
            <span>NVG Phosphore</span>
          </button>

          <button
            onClick={() => setNightVisionMode('infrared_white_hot')}
            className={`px-3 py-1.5 rounded text-xs font-bold font-mono-code flex items-center gap-1.5 transition cursor-pointer ${
              nightVisionMode === 'infrared_white_hot'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-cyan-300" />
            <span>White-Hot</span>
          </button>
        </div>
      </div>

      {/* Main Multi-Camera Matrix & Interactive Chamber */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Camera Zone Selector */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono-code text-[#D4AF37] uppercase font-bold px-1">
            <span>Zones & Tourelles PTZ ({cameraFeedZones.length}) :</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setViewLayout('single')}
                className={`p-1 rounded ${viewLayout === 'single' ? 'bg-blue-900 text-white' : 'text-slate-400 hover:text-white'}`}
                title="Vue Caméra Dédiée"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewLayout('grid')}
                className={`p-1 rounded ${viewLayout === 'grid' ? 'bg-blue-900 text-white' : 'text-slate-400 hover:text-white'}`}
                title="Mosaïque Multi-Vues"
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {cameraFeedZones.map(zone => {
              const isSelected = selectedZone.id === zone.id;
              return (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  className={`w-full p-3.5 rounded-xl border text-left transition cursor-pointer block ${
                    isSelected
                      ? 'bg-[#002147] border-[#D4AF37] text-white shadow-md'
                      : 'bg-[#001733]/80 hover:bg-[#002147]/60 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono-code font-bold text-[#D4AF37]">{zone.id}</span>
                    <span className={`text-[9px] font-mono-code px-1.5 py-0.5 rounded uppercase font-bold ${
                      zone.status === 'ALERTE_MOUVEMENT' 
                        ? 'bg-rose-950 text-rose-300 border border-rose-500/50 animate-pulse'
                        : 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                    }`}>
                      {zone.status === 'ALERTE_MOUVEMENT' ? 'Alerte Active' : 'En Ligne'}
                    </span>
                  </div>

                  <h4 className="text-xs font-extrabold text-white leading-tight">{zone.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 truncate">{zone.location}</p>

                  <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono-code text-slate-400">
                    <span>{zone.zoomMax}</span>
                    <span className="text-emerald-400">{zone.fps} FPS / 4K</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Main Video Feed Display / Simulation Screen */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Main Video View Screen */}
          <div className={`relative rounded-2xl border-2 border-slate-700 overflow-hidden shadow-2xl transition-all duration-300 min-h-[460px] flex flex-col justify-between p-4 select-none ${currentTheme.containerClass}`}>
            
            {/* Background Texture Overlay (Scanlines & Phosphor Grain) */}
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]" />
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

            {/* Top Video HUD Information Bar */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code bg-black/60 backdrop-blur-xs p-2.5 rounded-xl border border-white/20">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${isAlertBlinking ? 'bg-rose-500 animate-ping' : 'bg-red-600 animate-pulse'}`} />
                <span className="text-red-400 font-bold uppercase tracking-wider">● REC LIVE</span>
                <span className="text-white font-bold ml-1">{selectedZone.id}</span>
                <span className="text-slate-400">|</span>
                <span className="text-slate-300 truncate max-w-[180px]">{selectedZone.location}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${currentTheme.badgeColor}`}>
                  {currentTheme.themeLabel}
                </span>
                <span className="text-white font-bold">{currentTimestamp}</span>
              </div>
            </div>

            {/* Center Area: Simulated Video Content & AI Bounding Boxes */}
            <div className="relative z-10 flex-1 flex items-center justify-center my-4 overflow-hidden min-h-[260px]">
              
              {/* Stylized Visual Placeholder Scene based on Zone */}
              <div 
                className="w-full h-full absolute inset-0 flex items-center justify-center transition-transform duration-300"
                style={{
                  transform: `scale(${digitalZoomLevel}) translate(${ptzPan * 2}px, ${ptzTilt * 2}px)`
                }}
              >
                {/* Visual Graphics for kasumbalesa / airports / river */}
                <div className="w-full h-full flex flex-col items-center justify-center opacity-40">
                  <Crosshair className="w-32 h-32 text-white/30 animate-pulse stroke-[0.7]" />
                  <div className="text-[11px] font-mono-code tracking-widest text-white/60 mt-2 uppercase">
                    {selectedZone.name} — [FLUX VIDÉO CHIFFRÉ AES-256]
                  </div>
                </div>

                {/* AI Detection Bounding Boxes Overlay */}
                {aiTrackingEnabled && selectedZone.detectedObjects.map((obj, idx) => (
                  <div
                    key={idx}
                    className="absolute border-2 border-emerald-400 bg-emerald-500/10 rounded pointer-events-auto transition-all shadow-[0_0_12px_#10b981]"
                    style={{
                      top: obj.box.top,
                      left: obj.box.left,
                      width: obj.box.width,
                      height: obj.box.height
                    }}
                  >
                    {/* Bounding Box Corner Target Accents */}
                    <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-emerald-300" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-emerald-300" />
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-emerald-300" />
                    <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-emerald-300" />

                    {/* AI Tag Banner */}
                    <div className="absolute -top-5 left-0 bg-black/85 text-emerald-300 border border-emerald-400 px-1.5 py-0.2 rounded text-[9px] font-mono-code font-bold whitespace-nowrap">
                      [IA {obj.confidence}%] {obj.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Alert Motion Ripple if triggered */}
              {isAlertBlinking && (
                <div className="absolute inset-0 border-4 border-rose-500 bg-rose-950/40 backdrop-blur-xs flex items-center justify-center text-center animate-pulse z-30">
                  <div className="p-4 bg-slate-950/90 border-2 border-rose-500 rounded-xl shadow-2xl space-y-1">
                    <AlertTriangle className="w-10 h-10 text-rose-500 mx-auto animate-bounce" />
                    <div className="text-sm font-extrabold text-white font-mono-code">ALERTE : MOUVEMENT SUSPECT DÉTECTÉ</div>
                    <div className="text-xs text-rose-300 font-mono-code">Secteur périmétrique {selectedZone.id} verrouillé</div>
                  </div>
                </div>
              )}

              {/* Snapshot Feedback Banner */}
              {snapshotTaken && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-emerald-950/90 border border-emerald-400 text-emerald-200 px-4 py-2 rounded-xl text-xs font-mono-code flex items-center gap-2 shadow-2xl z-30 animate-fadeIn">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Capture enregistrée sous : <strong>{snapshotTaken}</strong></span>
                </div>
              )}

            </div>

            {/* Bottom HUD Telemetry & Interactive Camera Controls Bar */}
            <div className="relative z-20 bg-black/75 backdrop-blur-xs p-3 rounded-xl border border-white/20 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-code">
              
              {/* Telemetry Readouts */}
              <div className="flex items-center gap-4 text-[11px] text-slate-300">
                <div>
                  <span className="text-slate-400">AZIMUTH:</span> <strong>{selectedZone.azimuth}</strong>
                </div>
                <div>
                  <span className="text-slate-400">TILT:</span> <strong>{selectedZone.tilt}</strong>
                </div>
                <div>
                  <span className="text-slate-400">ZOOM NUM:</span> <strong className="text-[#D4AF37]">{digitalZoomLevel.toFixed(1)}x</strong>
                </div>
                <div>
                  <span className="text-slate-400">LUX:</span> <strong>{selectedZone.lux} lx</strong>
                </div>
              </div>

              {/* Action Buttons & PTZ controls */}
              <div className="flex items-center gap-2">
                {/* AI Toggle */}
                <button
                  onClick={() => setAiTrackingEnabled(!aiTrackingEnabled)}
                  className={`px-2.5 py-1.5 rounded text-xs font-bold border transition cursor-pointer ${
                    aiTrackingEnabled 
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500'
                      : 'bg-slate-800 text-slate-400 border-slate-600'
                  }`}
                  title="Activer/Désactiver l'IA Bounding Box"
                >
                  IA Vision {aiTrackingEnabled ? 'ON' : 'OFF'}
                </button>

                {/* Zoom Controls */}
                <button
                  onClick={() => setDigitalZoomLevel(prev => Math.min(3, prev + 0.5))}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 cursor-pointer"
                  title="Zoom Avant"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDigitalZoomLevel(prev => Math.max(1, prev - 0.5))}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 cursor-pointer"
                  title="Zoom Arrière"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>

                {/* Test Alert Simulator */}
                <button
                  onClick={handleTriggerMotionAlert}
                  className="px-2.5 py-1.5 rounded bg-rose-900/80 hover:bg-rose-800 text-rose-200 border border-rose-600 text-xs font-bold cursor-pointer transition flex items-center gap-1"
                  title="Simuler une alerte de mouvement suspect"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  <span>Test Alerte</span>
                </button>

                {/* Snapshot Capture */}
                <button
                  onClick={handleTakeSnapshot}
                  className="px-2.5 py-1.5 rounded bg-[#D4AF37] hover:bg-[#c49f27] text-slate-950 text-xs font-bold cursor-pointer transition flex items-center gap-1 shadow"
                  title="Prendre une capture horodatée"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Capture Frame</span>
                </button>
              </div>

            </div>

          </div>

          {/* PTZ Micro-Pad & Quick Camera Info Box */}
          <div className="bg-[#002147]/80 p-4 rounded-xl border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-slate-200">
            <div className="flex items-center gap-3">
              {/* Mini Directional PTZ Pad */}
              <div className="grid grid-cols-3 gap-1 w-20">
                <div />
                <button 
                  onClick={() => handlePtzAdjust(0, -5)} 
                  className="p-1 bg-slate-800 hover:bg-slate-700 text-white rounded flex items-center justify-center border border-slate-600 cursor-pointer"
                  title="Tilt Haut"
                >
                  <ChevronUp className="w-3 h-3" />
                </button>
                <div />
                
                <button 
                  onClick={() => handlePtzAdjust(-5, 0)} 
                  className="p-1 bg-slate-800 hover:bg-slate-700 text-white rounded flex items-center justify-center border border-slate-600 cursor-pointer"
                  title="Pan Gauche"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <div className="w-full h-full bg-slate-900 rounded flex items-center justify-center text-[8px] text-slate-400">PTZ</div>
                <button 
                  onClick={() => handlePtzAdjust(5, 0)} 
                  className="p-1 bg-slate-800 hover:bg-slate-700 text-white rounded flex items-center justify-center border border-slate-600 cursor-pointer"
                  title="Pan Droite"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>

                <div />
                <button 
                  onClick={() => handlePtzAdjust(0, 5)} 
                  className="p-1 bg-slate-800 hover:bg-slate-700 text-white rounded flex items-center justify-center border border-slate-600 cursor-pointer"
                  title="Tilt Bas"
                >
                  <ChevronDown className="w-3 h-3" />
                </button>
                <div />
              </div>

              <div>
                <div className="text-white font-bold">Contrôleur Tourelle PTZ Asservie</div>
                <div className="text-[11px] text-slate-400">Position : Pan {ptzPan}° / Tilt {ptzTilt}° • Moteur Brushless 360° Continu</div>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-400 block">SERVEUR DGM STREAMING :</span>
              <span className="text-emerald-400 font-bold">RTSP / H.265 Chiffré (12.4 Mbps)</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
