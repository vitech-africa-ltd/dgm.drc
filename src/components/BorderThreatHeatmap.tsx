import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import { 
  ShieldAlert, 
  Flame, 
  Clock, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  Maximize2, 
  Eye, 
  Radio, 
  Activity, 
  X,
  FileSpreadsheet,
  FileCheck2,
  Info
} from 'lucide-react';
import { SecurityIncident, Language } from '../types';
import { mockSecurityIncidents } from '../data/mockIncidents';
import { soundManager } from '../utils/audioAlerts';

interface BorderThreatHeatmapProps {
  currentLang: Language;
  onSelectBorderPost?: (postId: string) => void;
}

type Timeframe = '24h' | '7d' | '30d';
type ThreatFilter = 'ALL' | 'CRITICAL' | 'FORGED_DOCUMENT' | 'CONTRABAND_SMUGGLING' | 'INTERPOL_FLAG' | 'UNAUTHORIZED_CROSSING';

export const BorderThreatHeatmap: React.FC<BorderThreatHeatmapProps> = ({
  currentLang,
  onSelectBorderPost
}) => {
  const [timeframe, setTimeframe] = useState<Timeframe>('24h');
  const [filterType, setFilterType] = useState<ThreatFilter>('ALL');
  const [minThreatScore, setMinThreatScore] = useState<number>(0);
  const [selectedIncident, setSelectedIncident] = useState<SecurityIncident | null>(null);
  const [isLiveStream, setIsLiveStream] = useState<boolean>(true);
  const [showDensityContours, setShowDensityContours] = useState<boolean>(true);
  const [showRadarScanLine, setShowRadarScanLine] = useState<boolean>(true);

  const svgRef = useRef<SVGSVGElement | null>(null);

  // Filtered incidents based on user criteria
  const filteredIncidents = useMemo(() => {
    return mockSecurityIncidents.filter(inc => {
      if (filterType !== 'ALL') {
        if (filterType === 'CRITICAL' && inc.severity !== 'CRITICAL') return false;
        if (filterType !== 'CRITICAL' && inc.incidentType !== filterType) return false;
      }
      if (inc.threatScore < minThreatScore) return false;
      return true;
    });
  }, [filterType, minThreatScore]);

  // Aggregate statistics for banner
  const stats = useMemo(() => {
    const totalIncidents = filteredIncidents.reduce((sum, inc) => {
      const count = timeframe === '24h' ? inc.count24h : timeframe === '7d' ? inc.count7d : inc.count30d;
      return sum + count;
    }, 0);

    const criticalCount = filteredIncidents.filter(inc => inc.severity === 'CRITICAL').length;
    const highestThreat = [...filteredIncidents].sort((a, b) => b.threatScore - a.threatScore)[0];
    const avgScore = filteredIncidents.length ? Math.round(filteredIncidents.reduce((sum, i) => sum + i.threatScore, 0) / filteredIncidents.length) : 0;

    return {
      totalIncidents,
      criticalCount,
      highestThreat,
      avgScore
    };
  }, [filteredIncidents, timeframe]);

  // Geo coordinate to SVG viewBox mapper for DRC (Longitude 11.5° to 31.5°, Latitude 5.5° to -14.0°)
  const projectCoordinates = (lat: number, lng: number, width = 800, height = 600) => {
    const minLng = 11.5;
    const maxLng = 31.8;
    const maxLat = 5.5;
    const minLat = -14.0;

    const x = ((lng - minLng) / (maxLng - minLng)) * (width - 120) + 60;
    const y = ((maxLat - lat) / (maxLat - minLat)) * (height - 120) + 60;
    return { x, y };
  };

  // D3 Rendering effect for Dynamic Heatmap Layers
  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = 800;
    const height = 600;

    // Clear previously rendered dynamic heatmap group
    svg.select('#d3-heatmap-dynamic-layer').remove();

    const heatmapGroup = svg.append('g').attr('id', 'd3-heatmap-dynamic-layer');

    // Color Scale: D3 Sequential interpolator for threat heat
    const colorScale = d3.scaleSequential()
      .domain([30, 100])
      .interpolator(d3.interpolateYlOrRd);

    // Render Heat Blobs & Radial Gradients
    filteredIncidents.forEach((incident) => {
      const { x, y } = projectCoordinates(incident.coordinates.lat, incident.coordinates.lng, width, height);
      const count = timeframe === '24h' ? incident.count24h : timeframe === '7d' ? incident.count7d : incident.count30d;
      
      // Radius scaled by incident intensity and timeframe
      const baseRadius = timeframe === '24h' ? 28 + (incident.threatScore * 0.45) : 35 + (incident.threatScore * 0.6);
      const intensity = Math.min(1, Math.max(0.25, incident.threatScore / 100));

      const gradId = `heat-grad-${incident.id}-${timeframe}`;

      // Create radial gradient in defs
      const defs = svg.select('defs');
      defs.select(`#${gradId}`).remove();

      const radialGrad = defs.append('radialGradient')
        .attr('id', gradId)
        .attr('cx', '50%')
        .attr('cy', '50%')
        .attr('r', '50%');

      const coreColor = incident.severity === 'CRITICAL' ? '#DC2626' : incident.severity === 'HIGH' ? '#EA580C' : '#CA8A04';

      radialGrad.append('stop')
        .attr('offset', '0%')
        .attr('stop-color', coreColor)
        .attr('stop-opacity', intensity * 0.85);

      radialGrad.append('stop')
        .attr('offset', '45%')
        .attr('stop-color', coreColor)
        .attr('stop-opacity', intensity * 0.45);

      radialGrad.append('stop')
        .attr('offset', '80%')
        .attr('stop-color', '#F59E0B')
        .attr('stop-opacity', intensity * 0.15);

      radialGrad.append('stop')
        .attr('offset', '100%')
        .attr('stop-color', '#F59E0B')
        .attr('stop-opacity', 0);

      // 1. Soft blurred thermal heat bloom
      if (showDensityContours) {
        heatmapGroup.append('circle')
          .attr('cx', x)
          .attr('cy', y)
          .attr('r', baseRadius * 1.5)
          .attr('fill', `url(#${gradId})`)
          .attr('filter', 'url(#threat-blur)')
          .style('pointer-events', 'none');
      }

      // 2. Animated Pulsating Wave Rings for Active Hotspots
      if (incident.severity === 'CRITICAL' || incident.threatScore > 75) {
        const pulseCircle = heatmapGroup.append('circle')
          .attr('cx', x)
          .attr('cy', y)
          .attr('r', 16)
          .attr('fill', 'none')
          .attr('stroke', coreColor)
          .attr('stroke-width', 2)
          .attr('opacity', 0.8)
          .style('pointer-events', 'none');

        // Continuous pulse animation via D3 transition loop
        function repeatPulse() {
          pulseCircle
            .attr('r', 12)
            .attr('opacity', 0.9)
            .transition()
            .duration(2000)
            .ease(d3.easeCubicOut)
            .attr('r', baseRadius * 1.2)
            .attr('opacity', 0)
            .on('end', repeatPulse);
        }
        repeatPulse();
      }

      // 3. Central Interactive Hotspot Node
      const nodeGroup = heatmapGroup.append('g')
        .attr('class', 'cursor-pointer transition-transform')
        .attr('transform', `translate(${x}, ${y})`)
        .on('click', () => {
          setSelectedIncident(incident);
          soundManager.playSoftClick();
          if (onSelectBorderPost) {
            onSelectBorderPost(incident.borderPostId);
          }
        });

      // Interactive circle target with hover magnification
      nodeGroup.append('circle')
        .attr('r', incident.severity === 'CRITICAL' ? 14 : 11)
        .attr('fill', coreColor)
        .attr('stroke', '#FFFFFF')
        .attr('stroke-width', 2.5)
        .attr('filter', 'drop-shadow(0px 2px 4px rgba(0,0,0,0.3))');

      // Incident count indicator badge inside circle
      nodeGroup.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '0.35em')
        .attr('fill', '#FFFFFF')
        .attr('font-size', '10px')
        .attr('font-weight', 'bold')
        .attr('font-family', 'monospace')
        .text(count);

      // Station Label Tag
      const labelGroup = nodeGroup.append('g')
        .attr('transform', 'translate(0, 22)');

      const labelText = incident.borderPostName.split('(')[0].replace('Poste Frontière de ', '').trim();

      labelGroup.append('rect')
        .attr('x', -labelText.length * 3.5 - 6)
        .attr('y', -8)
        .attr('width', labelText.length * 7 + 12)
        .attr('height', 16)
        .attr('rx', 3)
        .attr('fill', '#0F172A')
        .attr('fill-opacity', 0.85)
        .attr('stroke', coreColor)
        .attr('stroke-width', 1);

      labelGroup.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '0.3em')
        .attr('fill', '#FFFFFF')
        .attr('font-size', '9px')
        .attr('font-family', 'monospace')
        .attr('font-weight', 'bold')
        .text(labelText);
    });

  }, [filteredIncidents, timeframe, showDensityContours]);

  const getIncidentTypeLabel = (type: SecurityIncident['incidentType']) => {
    switch (type) {
      case 'FORGED_DOCUMENT':
        return { label: 'Fraude Documentaire / Faux Passeport', color: 'text-amber-700 bg-amber-50 border-amber-300' };
      case 'CONTRABAND_SMUGGLING':
        return { label: 'Contrebande & Fraude Douanière', color: 'text-rose-700 bg-rose-50 border-rose-300' };
      case 'INTERPOL_FLAG':
        return { label: 'Signalement Interpol / Mandat d’Arrêt', color: 'text-purple-700 bg-purple-50 border-purple-300' };
      case 'UNAUTHORIZED_CROSSING':
        return { label: 'Franchissement Illégal de Frontière', color: 'text-red-700 bg-red-50 border-red-300' };
      case 'VISA_OVERSTAY':
        return { label: 'Dépassement de Séjour Réglementaire', color: 'text-blue-700 bg-blue-50 border-blue-300' };
      default:
        return { label: 'Incident Frontalier', color: 'text-slate-700 bg-slate-50 border-slate-300' };
    }
  };

  return (
    <div className="bg-[#0b1320] text-slate-100 rounded-xl border border-slate-700 shadow-xl overflow-hidden font-sans">
      {/* Top Threat Heatmap Header */}
      <div className="bg-[#060c17] px-4 py-3 border-b border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-rose-950/80 border border-rose-500/50 flex items-center justify-center text-rose-400">
            <Flame className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white font-serif-official">
                Heatmap Régional des Menaces & Incidents (D3 Intelligence)
              </h3>
              <span className="flex items-center gap-1 text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-full bg-rose-950 text-rose-300 border border-rose-600">
                <Radio className="w-3 h-3 animate-ping text-rose-400" />
                LIVE DGM RADAR
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono-code">
              Cartographie géospatiale de densité thermique des infractions, fraudes documentaires et interdictions
            </p>
          </div>
        </div>

        {/* Timeframe Toggles */}
        <div className="flex items-center gap-1 bg-[#101b2e] p-1 rounded-lg border border-slate-700 text-xs font-mono-code">
          <span className="text-[10px] text-slate-400 px-2 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Période :
          </span>
          {(['24h', '7d', '30d'] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2.5 py-1 rounded font-bold transition cursor-pointer ${
                timeframe === tf
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tf === '24h' ? '24 Heures' : tf === '7d' ? '7 Jours' : '30 Jours'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-[#0d1726] border-b border-slate-700/60 text-xs font-mono-code">
        <div className="p-2.5 rounded bg-[#132238] border border-slate-700/60">
          <div className="text-[11px] text-slate-400">Total Incidents Interceptés ({timeframe})</div>
          <div className="text-xl font-bold text-rose-400 flex items-center gap-2">
            <span>{stats.totalIncidents}</span>
            <span className="text-[10px] font-normal px-1.5 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-800">
              +{timeframe === '24h' ? '12%' : '8%'} vs prev
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded bg-[#132238] border border-slate-700/60">
          <div className="text-[11px] text-slate-400">Points Chauds Critiques (Rouge)</div>
          <div className="text-xl font-bold text-amber-400 flex items-center gap-2">
            <span>{stats.criticalCount} Postes</span>
            <Flame className="w-4 h-4 text-rose-500 animate-bounce" />
          </div>
        </div>

        <div className="p-2.5 rounded bg-[#132238] border border-slate-700/60">
          <div className="text-[11px] text-slate-400">Score de Menace Moyen DGM</div>
          <div className="text-xl font-bold text-blue-300">
            {stats.avgScore} <span className="text-xs text-slate-400">/ 100</span>
          </div>
        </div>

        <div className="p-2.5 rounded bg-[#132238] border border-slate-700/60">
          <div className="text-[11px] text-slate-400">Zone la Plus Active</div>
          <div className="text-sm font-bold text-emerald-300 truncate" title={stats.highestThreat?.borderPostName}>
            {stats.highestThreat ? stats.highestThreat.borderPostName.split('—')[0] : 'N/A'}
          </div>
        </div>
      </div>

      {/* Interactive Controls & Filters Bar */}
      <div className="p-3 bg-[#0a121f] border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Threat Category Filter */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-slate-400 flex items-center gap-1 font-mono-code text-[11px]">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            Vecteur :
          </span>
          {[
            { id: 'ALL', label: 'Tous' },
            { id: 'CRITICAL', label: '🚨 Critiques' },
            { id: 'FORGED_DOCUMENT', label: 'Faux Papiers' },
            { id: 'CONTRABAND_SMUGGLING', label: 'Contrebande' },
            { id: 'INTERPOL_FLAG', label: 'Interpol' },
            { id: 'UNAUTHORIZED_CROSSING', label: 'Infiltration' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id as ThreatFilter)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono-code font-semibold transition cursor-pointer ${
                filterType === f.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Heatmap Layer Controls */}
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer font-mono-code">
            <input
              type="checkbox"
              checked={showDensityContours}
              onChange={(e) => setShowDensityContours(e.target.checked)}
              className="rounded accent-rose-600"
            />
            <span>Halos Thermiques D3</span>
          </label>

          <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer font-mono-code">
            <input
              type="checkbox"
              checked={showRadarScanLine}
              onChange={(e) => setShowRadarScanLine(e.target.checked)}
              className="rounded accent-emerald-500"
            />
            <span>Balayage Radar</span>
          </label>
        </div>
      </div>

      {/* Main Heatmap Visualizer Canvas & Detail Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 relative">
        {/* SVG D3 Canvas (2 Columns on Large) */}
        <div className="lg:col-span-2 relative min-h-[460px] bg-[#070e1a] flex items-center justify-center p-2 overflow-hidden select-none">
          {/* Radar Background Circular Grid Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-[500px] h-[500px] rounded-full border border-blue-400/40"></div>
            <div className="absolute w-[360px] h-[360px] rounded-full border border-blue-400/30"></div>
            <div className="absolute w-[220px] h-[220px] rounded-full border border-blue-400/30"></div>
            <div className="absolute w-full h-[1px] bg-blue-500/20"></div>
            <div className="absolute h-full w-[1px] bg-blue-500/20"></div>
          </div>

          {/* Animated Sweeping Radar Beam */}
          {showRadarScanLine && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="w-full h-full animate-[spin_8s_linear_infinite] origin-center opacity-30 bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(16,185,129,0.3)_360deg)]"></div>
            </div>
          )}

          {/* SVG Map Container */}
          <svg
            ref={svgRef}
            viewBox="0 0 800 600"
            className="w-full h-auto max-h-[500px] z-10"
            style={{ filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.5))' }}
          >
            <defs>
              {/* D3 Gaussian blur filter for smooth thermal dissipation */}
              <filter id="threat-blur" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="16" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base DRC Simplified Border Geometry */}
            <g id="drc-country-outline" opacity="0.35">
              {/* Simplified DRC Geographic Polygon Schematic */}
              <path
                d="M 180,240 L 220,170 L 320,140 L 440,110 L 520,130 L 610,120 L 670,160 L 690,220 L 670,300 L 690,380 L 650,460 L 590,520 L 520,530 L 460,470 L 380,440 L 300,430 L 250,490 L 190,460 L 170,390 L 130,370 L 120,320 L 180,240 Z"
                fill="#13233c"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeDasharray="4,4"
              />
              {/* Congo River Flow Schematic */}
              <path
                d="M 170,390 Q 220,300 320,240 T 480,210 T 600,280"
                fill="none"
                stroke="#1e3a8a"
                strokeWidth="3"
                opacity="0.6"
              />
              <text x="360" y="280" fill="#475569" fontSize="20" fontWeight="bold" fontFamily="monospace" opacity="0.4" textAnchor="middle">
                RÉPUBLIQUE DÉMOCRATIQUE DU CONGO
              </text>
            </g>

            {/* Dynamic D3 Heatmap Circles & Blobs are injected into #d3-heatmap-dynamic-layer via useEffect */}
          </svg>

          {/* Floating Scale Legend in Canvas */}
          <div className="absolute bottom-3 left-3 bg-[#0b1524]/90 backdrop-blur-sm p-2 rounded-lg border border-slate-700 text-[10px] font-mono-code space-y-1 z-20">
            <div className="text-slate-400 font-bold uppercase tracking-wider">Échelle d'Intensité de Menace :</div>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 rounded bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600"></div>
              <span className="text-slate-300">Faible (0) → Critique (100)</span>
            </div>
          </div>
        </div>

        {/* Incident Detail Inspector Panel (1 Column on Large) */}
        <div className="bg-[#0e192b] border-t lg:border-t-0 lg:border-l border-slate-700/80 p-4 flex flex-col justify-between space-y-4">
          {selectedIncident ? (
            <div className="space-y-4 text-left">
              {/* Header */}
              <div className="flex items-start justify-between border-b border-slate-700 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono-code font-bold px-2 py-0.5 rounded border ${
                      selectedIncident.severity === 'CRITICAL'
                        ? 'bg-rose-950 text-rose-300 border-rose-600'
                        : selectedIncident.severity === 'HIGH'
                        ? 'bg-orange-950 text-orange-300 border-orange-600'
                        : 'bg-yellow-950 text-yellow-300 border-yellow-600'
                    }`}>
                      MENACE {selectedIncident.severity} ({selectedIncident.threatScore}/100)
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono-code">{selectedIncident.lastIncidentTime}</span>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1">
                    {selectedIncident.borderPostName}
                  </h4>
                  <div className="text-xs text-blue-300 font-mono-code">
                    Province du {selectedIncident.province} • ID: {selectedIncident.id}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedIncident(null)}
                  className="text-slate-400 hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Threat Category Badge */}
              <div>
                <span className="text-[10px] text-slate-400 block font-mono-code mb-1">VECTEUR PRINCIPAL D'INFRACTION :</span>
                <div className={`px-2.5 py-1.5 rounded-lg border text-xs font-mono-code font-bold ${getIncidentTypeLabel(selectedIncident.incidentType).color}`}>
                  {getIncidentTypeLabel(selectedIncident.incidentType).label}
                </div>
              </div>

              {/* Summary Description */}
              <div className="p-3 bg-[#14233c] rounded-lg border border-slate-700/60 space-y-1.5">
                <span className="text-[10px] text-slate-400 font-mono-code block font-bold flex items-center gap-1">
                  <Info className="w-3 h-3 text-blue-400" />
                  RAPPORT D'INTERCEPTION EN DIRECT :
                </span>
                <p className="text-xs text-slate-200 leading-relaxed font-sans">
                  {selectedIncident.recentSummary}
                </p>
              </div>

              {/* Interception Counts Breakdown */}
              <div className="grid grid-cols-3 gap-2 text-center font-mono-code text-xs">
                <div className="p-2 rounded bg-[#09111c] border border-slate-800">
                  <div className="text-[10px] text-slate-400">24H</div>
                  <div className="text-base font-bold text-rose-400">{selectedIncident.count24h}</div>
                </div>
                <div className="p-2 rounded bg-[#09111c] border border-slate-800">
                  <div className="text-[10px] text-slate-400">7 Jours</div>
                  <div className="text-base font-bold text-amber-400">{selectedIncident.count7d}</div>
                </div>
                <div className="p-2 rounded bg-[#09111c] border border-slate-800">
                  <div className="text-[10px] text-slate-400">30 Jours</div>
                  <div className="text-base font-bold text-blue-300">{selectedIncident.count30d}</div>
                </div>
              </div>

              {/* Recommended Action Protocol */}
              <div className="space-y-1.5 text-xs">
                <span className="text-[10px] text-slate-400 font-mono-code block font-bold uppercase">
                  Consignes Opérationnelles Immédiates :
                </span>
                <ul className="space-y-1 text-slate-300 text-[11px]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Contrôle biométrique approfondi à 100% des flux entrants.</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Déploiement renforcé de la Brigade Canine (K-9).</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Signalement automatique à la centrale DGM Kinshasa.</span>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 text-slate-400">
              <div className="w-12 h-12 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slate-200">Sélectionnez un Point Chaud</h5>
                <p className="text-xs text-slate-400 font-mono-code mt-1 leading-relaxed">
                  Cliquez sur n'importe quel cercle sur la carte thermique pour inspecter les incidents récents, les alertes Interpol et les statistiques d'interdiction.
                </p>
              </div>
            </div>
          )}

          {/* Officer Quick Alert Dispatch Button */}
          <div className="pt-2 border-t border-slate-700">
            <button
              onClick={() => {
                soundManager.playSecurityAlert();
              }}
              className="w-full py-2 px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs font-mono-code flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Diffuser Alerte Flash DGM (Sonore)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
