import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { 
  Radar, 
  Activity, 
  Crosshair, 
  AlertTriangle, 
  ShieldCheck, 
  ShieldAlert, 
  Radio, 
  Layers, 
  Filter, 
  Truck, 
  Plane, 
  Ship, 
  Navigation, 
  Zap, 
  CheckCircle2, 
  RefreshCw, 
  Sliders, 
  Compass,
  Play,
  Pause
} from 'lucide-react';
import { Language } from '../types';

export interface RadarTarget {
  id: string;
  callsign: string;
  type: 'TRUCK' | 'PATROL' | 'VESSEL' | 'DRONE' | 'SUSPECT';
  categoryLabel: string;
  sector: 'KASUMBALESA' | 'KINSHASA_POOL' | 'GOMA_KIVU' | 'TANGANYIKA';
  distanceKm: number; // 0 to 50 km
  angleDeg: number; // 0 to 360 deg
  speedKmH: number;
  headingDeg: number;
  rcsM2: number; // Radar Cross Section
  transponder: 'AIS_ACTIVE' | 'MODE_S' | 'DGM_IFF' | 'NON_COOPERATIVE';
  threatLevel: 'CLEAR' | 'INSPECTION' | 'HIGH_ALERT';
  description: string;
}

const initialRadarTargets: RadarTarget[] = [
  {
    id: 'TGT-01',
    callsign: 'CONVOY-ZM-449',
    type: 'TRUCK',
    categoryLabel: 'Poids Lourd Fret International',
    sector: 'KASUMBALESA',
    distanceKm: 14.5,
    angleDeg: 45,
    speedKmH: 42,
    headingDeg: 190,
    rcsM2: 18.5,
    transponder: 'MODE_S',
    threatLevel: 'CLEAR',
    description: 'Camion grumier en règle, manifeste électronique DGM validé.'
  },
  {
    id: 'TGT-02',
    callsign: 'PATROL-DGM-04',
    type: 'PATROL',
    categoryLabel: 'Unité Mobile Patrouille DGM',
    sector: 'KASUMBALESA',
    distanceKm: 28.0,
    angleDeg: 130,
    speedKmH: 55,
    headingDeg: 310,
    rcsM2: 6.2,
    transponder: 'DGM_IFF',
    threatLevel: 'CLEAR',
    description: 'Véhicule d’intervention rapide frontière Est.'
  },
  {
    id: 'TGT-03',
    callsign: 'BARGE-BNG-88',
    type: 'VESSEL',
    categoryLabel: 'Navette Fluviale Régulière',
    sector: 'KINSHASA_POOL',
    distanceKm: 8.2,
    angleDeg: 285,
    speedKmH: 22,
    headingDeg: 105,
    rcsM2: 12.0,
    transponder: 'AIS_ACTIVE',
    threatLevel: 'CLEAR',
    description: 'Traversée Brazzaville - Kinshasa Beach Ngobila.'
  },
  {
    id: 'TGT-04',
    callsign: 'UAV-SURV-02',
    type: 'DRONE',
    categoryLabel: 'Drone Tactique Surveillance Thermique',
    sector: 'GOMA_KIVU',
    distanceKm: 34.0,
    angleDeg: 210,
    speedKmH: 85,
    headingDeg: 45,
    rcsM2: 0.8,
    transponder: 'DGM_IFF',
    threatLevel: 'CLEAR',
    description: 'Patrouille aérienne autonome crête volcanique.'
  },
  {
    id: 'TGT-05',
    callsign: 'SUSPECT-PIROGUE-X',
    type: 'SUSPECT',
    categoryLabel: 'Embarcation Non Déclarée (Hors-Chenal)',
    sector: 'KINSHASA_POOL',
    distanceKm: 18.4,
    angleDeg: 330,
    speedKmH: 38,
    headingDeg: 140,
    rcsM2: 3.4,
    transponder: 'NON_COOPERATIVE',
    threatLevel: 'HIGH_ALERT',
    description: 'Vitesse anormale hors couloir légal. Interception fluviale requise.'
  },
  {
    id: 'TGT-06',
    callsign: 'FREIGHT-ZM-102',
    type: 'TRUCK',
    categoryLabel: 'Poids Lourd Minier (Cuivre/Cobalt)',
    sector: 'KASUMBALESA',
    distanceKm: 22.0,
    angleDeg: 80,
    speedKmH: 48,
    headingDeg: 270,
    rcsM2: 22.0,
    transponder: 'MODE_S',
    threatLevel: 'INSPECTION',
    description: 'Balise GPS active. En attente au sas scanner à rayons X.'
  }
];

export const BorderRadarPanel: React.FC<{ currentLang?: Language }> = ({ currentLang = 'fr' }) => {
  const [selectedSector, setSelectedSector] = useState<'KASUMBALESA' | 'KINSHASA_POOL' | 'GOMA_KIVU' | 'TANGANYIKA'>('KASUMBALESA');
  const [targets, setTargets] = useState<RadarTarget[]>(initialRadarTargets);
  const [selectedTarget, setSelectedTarget] = useState<RadarTarget>(initialRadarTargets[0]);
  const [radarFilter, setRadarFilter] = useState<'ALL' | 'SUSPECT' | 'TRUCK' | 'VESSEL' | 'DRONE'>('ALL');
  const [sweepAngle, setSweepAngle] = useState(0);
  const [isLiveSimActive, setIsLiveSimActive] = useState(true);
  const [geofenceBreachSimulated, setGeofenceBreachSimulated] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  // Animate Sweep & Target movement with requestAnimationFrame/Interval
  useEffect(() => {
    if (!isLiveSimActive) return;

    const interval = setInterval(() => {
      setSweepAngle(prev => (prev + 2.5) % 360);

      // Simulate subtle target dynamic drift
      setTargets(prevTargets => 
        prevTargets.map(tgt => {
          // slight movement along trajectory
          const angleDelta = (Math.random() - 0.5) * 0.4;
          const distDelta = (Math.random() - 0.48) * 0.1;
          const newDist = Math.max(4, Math.min(48, tgt.distanceKm + distDelta));
          const newAngle = (tgt.angleDeg + angleDelta + 360) % 360;
          return {
            ...tgt,
            distanceKm: parseFloat(newDist.toFixed(2)),
            angleDeg: parseFloat(newAngle.toFixed(1))
          };
        })
      );
    }, 40);

    return () => clearInterval(interval);
  }, [isLiveSimActive]);

  // Trigger simulated incursion
  const handleTriggerIncursionSimulation = () => {
    setGeofenceBreachSimulated(true);

    const alertTarget: RadarTarget = {
      id: `TGT-ALERT-${Date.now().toString().slice(-4)}`,
      callsign: 'TARGET-INCURSION-09',
      type: 'SUSPECT',
      categoryLabel: 'Incursion Hors-Piste Détectée',
      sector: selectedSector,
      distanceKm: 12.0,
      angleDeg: Math.floor(Math.random() * 360),
      speedKmH: 68,
      headingDeg: 215,
      rcsM2: 7.5,
      transponder: 'NON_COOPERATIVE',
      threatLevel: 'HIGH_ALERT',
      description: 'Coupure de faisceau et franchissement illégal de la frontière verte !'
    };

    setTargets(prev => [alertTarget, ...prev]);
    setSelectedTarget(alertTarget);

    setTimeout(() => {
      setGeofenceBreachSimulated(false);
    }, 6000);
  };

  // Filtered radar targets
  const filteredTargets = targets.filter(t => {
    const matchesSector = t.sector === selectedSector || selectedSector === 'KASUMBALESA';
    const matchesFilter = radarFilter === 'ALL' || 
      (radarFilter === 'SUSPECT' && t.threatLevel === 'HIGH_ALERT') ||
      (radarFilter === 'TRUCK' && t.type === 'TRUCK') ||
      (radarFilter === 'VESSEL' && t.type === 'VESSEL') ||
      (radarFilter === 'DRONE' && t.type === 'DRONE');
    return matchesSector && matchesFilter;
  });

  // Calculate coordinates for SVG (center is 200, 200; radius max is 180)
  const maxRangeKm = 50;
  const radarRadius = 180;
  const cx = 200;
  const cy = 200;

  const getTargetCoordinates = (distKm: number, angleDeg: number) => {
    const r = (distKm / maxRangeKm) * radarRadius;
    const rad = ((angleDeg - 90) * Math.PI) / 180; // 0 deg is North (top)
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  };

  // Sweep Line Endpoint
  const sweepRad = ((sweepAngle - 90) * Math.PI) / 180;
  const sweepX = cx + radarRadius * Math.cos(sweepRad);
  const sweepY = cy + radarRadius * Math.sin(sweepRad);

  return (
    <div className="space-y-6 text-left">
      
      {/* Top Banner */}
      <div className="bg-[#002147] p-5 rounded-xl border border-blue-900 shadow-md text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-blue-950/80 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-mono-code font-bold uppercase">
            <Radar className="w-3.5 h-3.5 text-[#D4AF37] animate-spin" />
            <span>RADAR TACTIQUE 3D DOPPLER (C4ISR FRONTIÈRE DGM)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            Surveillance Radar & Télémétrie des Mouvements Frontaliers
          </h3>
          <p className="text-xs text-slate-300">
            Suivi vectoriel en temps réel des convois routiers, patrouilles DGM, navettes fluviales et alertes d'incursion.
          </p>
        </div>

        {/* Sector Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedSector('KASUMBALESA')}
            className={`px-3 py-1.5 rounded text-xs font-bold font-mono-code transition cursor-pointer ${
              selectedSector === 'KASUMBALESA'
                ? 'bg-[#D4AF37] text-slate-950 font-extrabold shadow'
                : 'bg-blue-950/80 text-slate-300 hover:text-white border border-blue-800'
            }`}
          >
            Kasumbalesa RN1
          </button>

          <button
            onClick={() => setSelectedSector('KINSHASA_POOL')}
            className={`px-3 py-1.5 rounded text-xs font-bold font-mono-code transition cursor-pointer ${
              selectedSector === 'KINSHASA_POOL'
                ? 'bg-[#D4AF37] text-slate-950 font-extrabold shadow'
                : 'bg-blue-950/80 text-slate-300 hover:text-white border border-blue-800'
            }`}
          >
            Beach Ngobila (Fluvial)
          </button>

          <button
            onClick={() => setSelectedSector('GOMA_KIVU')}
            className={`px-3 py-1.5 rounded text-xs font-bold font-mono-code transition cursor-pointer ${
              selectedSector === 'GOMA_KIVU'
                ? 'bg-[#D4AF37] text-slate-950 font-extrabold shadow'
                : 'bg-blue-950/80 text-slate-300 hover:text-white border border-blue-800'
            }`}
          >
            Goma (Nord-Kivu)
          </button>
        </div>
      </div>

      {/* Main Radar Display and Telemetry Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: SVG/D3 Radar Scope Visualization */}
        <div className="lg:col-span-7 bg-[#001428] border-2 border-emerald-500/40 rounded-2xl p-4 shadow-2xl relative overflow-hidden flex flex-col items-center justify-between text-emerald-400">
          
          {/* Top Scope Telemetry */}
          <div className="w-full flex items-center justify-between text-[11px] font-mono-code border-b border-emerald-900/60 pb-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-white font-bold">PORTÉE : 50 KM (BANDE X)</span>
            </div>
            <div className="text-slate-300">
              AZIMUTH BALAYAGE : <strong className="text-[#D4AF37]">{Math.floor(sweepAngle)}°</strong>
            </div>
          </div>

          {/* SVG Radar Scope Screen */}
          <div className="relative w-full max-w-[380px] aspect-square my-2 flex items-center justify-center">
            
            <svg 
              ref={svgRef}
              viewBox="0 0 400 400" 
              className="w-full h-full select-none"
            >
              <defs>
                {/* Radar Sweep Gradient Phosphor Trail */}
                <linearGradient id="sweepGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>

                {/* Glow Filter */}
                <filter id="radarGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Background Outer Border */}
              <circle cx={cx} cy={cy} r={radarRadius + 8} fill="#000d1a" stroke="#059669" strokeWidth="2.5" />
              <circle cx={cx} cy={cy} r={radarRadius} fill="#001a14" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Concentric Range Rings */}
              <circle cx={cx} cy={cy} r={radarRadius * 0.2} fill="none" stroke="#10b981" strokeWidth="0.8" strokeOpacity="0.4" />
              <circle cx={cx} cy={cy} r={radarRadius * 0.4} fill="none" stroke="#10b981" strokeWidth="0.8" strokeOpacity="0.4" />
              <circle cx={cx} cy={cy} r={radarRadius * 0.6} fill="none" stroke="#10b981" strokeWidth="0.8" strokeOpacity="0.4" />
              <circle cx={cx} cy={cy} r={radarRadius * 0.8} fill="none" stroke="#10b981" strokeWidth="0.8" strokeOpacity="0.4" />
              <circle cx={cx} cy={cy} r={radarRadius} fill="none" stroke="#10b981" strokeWidth="1.2" strokeOpacity="0.6" />

              {/* Distance Ring Markers Text */}
              <text x={cx + 5} y={cy - radarRadius * 0.2 + 10} fill="#10b981" fontSize="9" opacity="0.6" fontFamily="monospace">10km</text>
              <text x={cx + 5} y={cy - radarRadius * 0.4 + 10} fill="#10b981" fontSize="9" opacity="0.6" fontFamily="monospace">20km</text>
              <text x={cx + 5} y={cy - radarRadius * 0.6 + 10} fill="#10b981" fontSize="9" opacity="0.6" fontFamily="monospace">30km</text>
              <text x={cx + 5} y={cy - radarRadius * 0.8 + 10} fill="#10b981" fontSize="9" opacity="0.6" fontFamily="monospace">40km</text>
              <text x={cx + 5} y={cy - radarRadius + 12} fill="#10b981" fontSize="9" opacity="0.8" fontFamily="monospace">50km</text>

              {/* Azimuth Spokes (Lines across every 30 degrees) */}
              {[...Array(12)].map((_, i) => {
                const angle = i * 30;
                const rad = (angle * Math.PI) / 180;
                const x1 = cx + (radarRadius - 10) * Math.cos(rad);
                const y1 = cy + (radarRadius - 10) * Math.sin(rad);
                const x2 = cx + radarRadius * Math.cos(rad);
                const y2 = cy + radarRadius * Math.sin(rad);
                return (
                  <line 
                    key={i} 
                    x1={cx} 
                    y1={cy} 
                    x2={x2} 
                    y2={y2} 
                    stroke="#10b981" 
                    strokeWidth="0.6" 
                    strokeOpacity="0.25" 
                  />
                );
              })}

              {/* Cardinal Labels */}
              <text x={cx} y={cy - radarRadius - 2} fill="#D4AF37" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">N (000°)</text>
              <text x={cx + radarRadius + 2} y={cy + 4} fill="#D4AF37" fontSize="11" fontWeight="bold" textAnchor="start" fontFamily="monospace">E (090°)</text>
              <text x={cx} y={cy + radarRadius + 14} fill="#D4AF37" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">S (180°)</text>
              <text x={cx - radarRadius - 2} y={cy + 4} fill="#D4AF37" fontSize="11" fontWeight="bold" textAnchor="end" fontFamily="monospace">W (270°)</text>

              {/* Rotating Radar Sweep Beam */}
              <line 
                x1={cx} 
                y1={cy} 
                x2={sweepX} 
                y2={sweepY} 
                stroke="#34d399" 
                strokeWidth="2" 
                filter="url(#radarGlow)"
              />

              {/* Radar Sweep Pie Wedge (Fading Trail) */}
              <path
                d={`M ${cx} ${cy} L ${sweepX} ${sweepY} A ${radarRadius} ${radarRadius} 0 0 0 ${
                  cx + radarRadius * Math.cos(sweepRad - (35 * Math.PI) / 180)
                } ${cy + radarRadius * Math.sin(sweepRad - (35 * Math.PI) / 180)} Z`}
                fill="url(#sweepGradient)"
              />

              {/* Center Radar Base Station Dot */}
              <circle cx={cx} cy={cy} r="4" fill="#D4AF37" />
              <circle cx={cx} cy={cy} r="8" fill="none" stroke="#D4AF37" strokeWidth="1" />

              {/* Live Tracked Targets Blips */}
              {filteredTargets.map(tgt => {
                const coords = getTargetCoordinates(tgt.distanceKm, tgt.angleDeg);
                const isSelected = selectedTarget.id === tgt.id;
                const isHighThreat = tgt.threatLevel === 'HIGH_ALERT';

                return (
                  <g 
                    key={tgt.id}
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedTarget(tgt)}
                  >
                    {/* Blip Ping Wave if High Threat */}
                    {isHighThreat && (
                      <circle 
                        cx={coords.x} 
                        cy={coords.y} 
                        r="14" 
                        fill="none" 
                        stroke="#f43f5e" 
                        strokeWidth="1.5" 
                        className="animate-ping" 
                      />
                    )}

                    {/* Target Selected Reticle Box */}
                    {isSelected && (
                      <rect 
                        x={coords.x - 10} 
                        y={coords.y - 10} 
                        width="20" 
                        height="20" 
                        fill="none" 
                        stroke="#D4AF37" 
                        strokeWidth="1.5" 
                        strokeDasharray="2 2"
                      />
                    )}

                    {/* Vector Heading Line */}
                    <line 
                      x1={coords.x} 
                      y1={coords.y} 
                      x2={coords.x + 12 * Math.cos(((tgt.headingDeg - 90) * Math.PI) / 180)} 
                      y2={coords.y + 12 * Math.sin(((tgt.headingDeg - 90) * Math.PI) / 180)} 
                      stroke={isHighThreat ? '#f43f5e' : '#34d399'} 
                      strokeWidth="1.5" 
                    />

                    {/* Blip Target Dot */}
                    <circle 
                      cx={coords.x} 
                      cy={coords.y} 
                      r={isSelected ? "5" : "3.5"} 
                      fill={isHighThreat ? '#f43f5e' : isSelected ? '#D4AF37' : '#10b981'} 
                      filter="url(#radarGlow)"
                    />

                    {/* Callsign Label Next to Blip */}
                    <text 
                      x={coords.x + 8} 
                      y={coords.y - 4} 
                      fill={isHighThreat ? '#fca5a5' : isSelected ? '#fef08a' : '#a7f3d0'} 
                      fontSize="9" 
                      fontWeight="bold" 
                      fontFamily="monospace"
                    >
                      {tgt.callsign}
                    </text>
                  </g>
                );
              })}

            </svg>

          </div>

          {/* Bottom Scope Controls Bar */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-900/60 text-xs font-mono-code">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsLiveSimActive(!isLiveSimActive)}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 flex items-center gap-1 cursor-pointer"
              >
                {isLiveSimActive ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
                <span>{isLiveSimActive ? 'Pause Balayage' : 'Reprendre'}</span>
              </button>

              <button
                onClick={handleTriggerIncursionSimulation}
                className="px-2.5 py-1 rounded bg-rose-900/80 hover:bg-rose-800 text-rose-200 border border-rose-600 font-bold flex items-center gap-1 cursor-pointer"
                title="Simuler une incursion suspecte hors-piste"
              >
                <AlertTriangle className="w-3 h-3 text-rose-400" />
                <span>Simuler Incursion</span>
              </button>
            </div>

            <span className="text-slate-400 text-[11px]">
              Cibles Actives : <strong className="text-emerald-400">{filteredTargets.length}</strong>
            </span>
          </div>

        </div>

        {/* Right Side: Tactical Target Telemetry & Detail Drawer */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Target Filter Pills */}
          <div className="bg-[#002147]/90 p-3 rounded-xl border border-slate-700 flex flex-wrap gap-1.5 text-xs font-mono-code">
            <button
              onClick={() => setRadarFilter('ALL')}
              className={`px-2.5 py-1 rounded ${radarFilter === 'ALL' ? 'bg-[#D4AF37] text-slate-950 font-bold' : 'text-slate-300 hover:text-white bg-slate-800'}`}
            >
              Tous ({targets.length})
            </button>
            <button
              onClick={() => setRadarFilter('SUSPECT')}
              className={`px-2.5 py-1 rounded ${radarFilter === 'SUSPECT' ? 'bg-rose-600 text-white font-bold' : 'text-slate-300 hover:text-white bg-slate-800'}`}
            >
              Alertes Suspectes
            </button>
            <button
              onClick={() => setRadarFilter('TRUCK')}
              className={`px-2.5 py-1 rounded ${radarFilter === 'TRUCK' ? 'bg-blue-600 text-white font-bold' : 'text-slate-300 hover:text-white bg-slate-800'}`}
            >
              Poids Lourds
            </button>
            <button
              onClick={() => setRadarFilter('VESSEL')}
              className={`px-2.5 py-1 rounded ${radarFilter === 'VESSEL' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-300 hover:text-white bg-slate-800'}`}
            >
              Fluvial / Bateaux
            </button>
          </div>

          {/* Selected Target Tactical Dossier */}
          {selectedTarget && (
            <div className="bg-[#002147]/90 p-5 rounded-xl border-2 border-[#D4AF37] shadow-xl text-white space-y-4">
              
              {/* Header */}
              <div className="flex items-start justify-between border-b border-blue-900 pb-3">
                <div>
                  <span className="text-[10px] text-[#D4AF37] font-mono-code font-bold uppercase tracking-wider block">
                    CIBLE VECTORIELLE SÉLECTIONNÉE
                  </span>
                  <h4 className="text-lg font-extrabold text-white font-mono-code mt-0.5">
                    {selectedTarget.callsign}
                  </h4>
                  <span className="text-xs text-slate-300 font-sans">{selectedTarget.categoryLabel}</span>
                </div>

                <span className={`px-2.5 py-1 rounded text-[10px] font-mono-code font-bold uppercase border ${
                  selectedTarget.threatLevel === 'HIGH_ALERT'
                    ? 'bg-rose-950 text-rose-300 border-rose-500 animate-pulse'
                    : selectedTarget.threatLevel === 'INSPECTION'
                    ? 'bg-amber-950 text-amber-300 border-amber-500'
                    : 'bg-emerald-950 text-emerald-300 border-emerald-500'
                }`}>
                  {selectedTarget.threatLevel === 'HIGH_ALERT' ? 'INTERCEPTION' : selectedTarget.threatLevel === 'INSPECTION' ? 'CONTRÔLE' : 'CONFORME'}
                </span>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs font-mono-code">
                <div className="bg-slate-900/80 p-2.5 rounded border border-slate-700">
                  <span className="text-[10px] text-slate-400 block">Distance de la Station :</span>
                  <strong className="text-white text-sm">{selectedTarget.distanceKm} km</strong>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded border border-slate-700">
                  <span className="text-[10px] text-slate-400 block">Gisement Azimut :</span>
                  <strong className="text-[#D4AF37] text-sm">{selectedTarget.angleDeg}°</strong>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded border border-slate-700">
                  <span className="text-[10px] text-slate-400 block">Vitesse Vectorielle :</span>
                  <strong className="text-emerald-400 text-sm">{selectedTarget.speedKmH} km/h</strong>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded border border-slate-700">
                  <span className="text-[10px] text-slate-400 block">Cap / Trajectoire :</span>
                  <strong className="text-cyan-300 text-sm">{selectedTarget.headingDeg}°</strong>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded border border-slate-700">
                  <span className="text-[10px] text-slate-400 block">Surface SER (RCS) :</span>
                  <span className="text-slate-200">{selectedTarget.rcsM2} m²</span>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded border border-slate-700">
                  <span className="text-[10px] text-slate-400 block">Transpondeur :</span>
                  <span className="text-yellow-300 font-bold">{selectedTarget.transponder}</span>
                </div>
              </div>

              {/* Description & Action */}
              <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-700 text-xs">
                <span className="text-[10px] text-slate-400 font-mono-code uppercase block mb-1">Rapport de Situation Tactique :</span>
                <p className="text-slate-200 leading-relaxed font-sans">{selectedTarget.description}</p>
              </div>

              {/* Threat Dispatch Action Button */}
              {selectedTarget.threatLevel === 'HIGH_ALERT' && (
                <button
                  type="button"
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-lg shadow-md transition flex items-center justify-center gap-2 cursor-pointer font-mono-code"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>Dépêcher Patrouille d'Interception Immédiate</span>
                </button>
              )}

            </div>
          )}

          {/* Quick Tactical Feed Alert */}
          {geofenceBreachSimulated && (
            <div className="p-3.5 bg-rose-950/90 border-2 border-rose-500 rounded-xl text-rose-200 text-xs font-mono-code flex items-start gap-2 shadow-2xl animate-bounce">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <strong>ALERTE RUPTURE GÉOFENCE :</strong>
                <p className="text-[11px] text-rose-300 mt-0.5">Incursion non identifiée repérée à 12km au Sud-Ouest du poste frontalier.</p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
