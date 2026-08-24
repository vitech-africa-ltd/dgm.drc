import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  Search, 
  Filter, 
  Plane, 
  Truck, 
  Ship, 
  Clock, 
  Phone, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  Info, 
  Shield, 
  X,
  Compass,
  Building,
  Scan
} from 'lucide-react';
import { BorderPost, Language } from '../types';
import { translations } from '../locales/translations';
import { BorderThreatHeatmap } from './BorderThreatHeatmap';
import { Flame } from 'lucide-react';

interface BorderPostsMapProps {
  borderPosts: BorderPost[];
  currentLang: Language;
}

export const BorderPostsMap: React.FC<BorderPostsMapProps> = ({ borderPosts, currentLang }) => {
  const [activeTab, setActiveTab] = useState<'standard' | 'threat_heatmap'>('standard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [selectedProvince, setSelectedProvince] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [activePost, setActivePost] = useState<BorderPost | null>(null);

  const t = translations[currentLang];

  // Distinct Filter Options
  const neighboringCountries = useMemo(() => {
    const list = Array.from(new Set(borderPosts.map(p => p.neighboringCountry)));
    return ['All', ...list];
  }, [borderPosts]);

  const provinces = useMemo(() => {
    const list = Array.from(new Set(borderPosts.map(p => p.province)));
    return ['All', ...list];
  }, [borderPosts]);

  // Filtered List
  const filteredPosts = useMemo(() => {
    return borderPosts.filter(p => {
      const matchesSearch = 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.province.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.neighboringCountry.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = selectedType === 'All' || p.type === selectedType;
      const matchesCountry = selectedCountry === 'All' || p.neighboringCountry === selectedCountry;
      const matchesProvince = selectedProvince === 'All' || p.province === selectedProvince;
      const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;

      return matchesSearch && matchesType && matchesCountry && matchesProvince && matchesStatus;
    });
  }, [borderPosts, searchTerm, selectedType, selectedCountry, selectedProvince, selectedStatus]);

  const getStatusBadge = (status: BorderPost['status']) => {
    switch (status) {
      case 'Open 24/7':
        return 'bg-emerald-50 text-emerald-700 border-emerald-300';
      case 'Scheduled Hours':
        return 'bg-blue-50 text-blue-800 border-blue-300';
      case 'Restricted':
        return 'bg-amber-50 text-amber-800 border-amber-300';
      case 'Under Maintenance':
        return 'bg-rose-50 text-rose-700 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  const getTypeIcon = (type: BorderPost['type']) => {
    switch (type) {
      case 'Airport':
        return <Plane className="w-4 h-4 text-[#002147]" />;
      case 'Land':
        return <Truck className="w-4 h-4 text-[#856404]" />;
      case 'River':
      case 'Maritime':
        return <Ship className="w-4 h-4 text-blue-700" />;
      default:
        return <MapPin className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <section id="border-posts" className="py-16 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#002147] text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>RÉSEAU OFFICIEL DES FRONTIÈRES</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t.borderPostsTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.borderPostsSubtitle}
          </p>

          {/* View Mode Tabs (Standard Network vs D3 Regional Threat Heatmap) */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-300 shadow-inner">
              <button
                onClick={() => setActiveTab('standard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono-code font-bold transition cursor-pointer ${
                  activeTab === 'standard'
                    ? 'bg-[#002147] text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <Compass className="w-4 h-4 text-[#D4AF37]" />
                <span>Carte des Postes Frontaliers</span>
              </button>

              <button
                onClick={() => setActiveTab('threat_heatmap')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono-code font-bold transition cursor-pointer ${
                  activeTab === 'threat_heatmap'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <Flame className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>Heatmap Régional des Menaces (D3)</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-400 text-black font-extrabold uppercase">
                  LIVE
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* View 1: D3 Regional Threat Heatmap */}
        {activeTab === 'threat_heatmap' ? (
          <div className="mb-10 animate-fadeIn">
            <BorderThreatHeatmap
              currentLang={currentLang}
              onSelectBorderPost={(postId) => {
                const found = borderPosts.find(p => p.id === postId || p.id.includes(postId));
                if (found) setActivePost(found);
              }}
            />
          </div>
        ) : (
          /* View 2: Standard Schematic Map Visual + Live Radar Card */
          <div className="mb-10 rounded-lg bg-slate-50 border border-slate-200 p-6 shadow-xs relative overflow-hidden animate-fadeIn">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Interactive SVG Schematic Map */}
            <div className="w-full lg:w-2/3 h-72 sm:h-80 bg-white rounded border border-slate-200 relative flex items-center justify-center p-4 overflow-hidden">
              {/* Grid Lines */}
              <div className="absolute inset-0 bg-[radial-gradient(#00214710_1px,transparent_1px)] [background-size:24px_24px]"></div>
              
              {/* National Border Outline Mock */}
              <svg viewBox="0 0 500 400" className="w-full h-full max-h-72 text-blue-900/40 drop-shadow-sm">
                {/* Abstract DRC boundary path */}
                <path
                  d="M 120 180 Q 150 120 220 130 T 320 140 Q 380 160 410 220 T 360 320 Q 300 370 240 330 T 150 300 Q 90 280 110 230 Z"
                  fill="rgba(0, 33, 71, 0.05)"
                  stroke="#002147"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                {/* Congo River Flow representation */}
                <path
                  d="M 140 240 Q 200 170 280 190 T 380 250"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2"
                />
              </svg>

              {/* Dynamic Map Pins */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Kinshasa */}
                <button 
                  onClick={() => setActivePost(borderPosts[0])}
                  className="pointer-events-auto absolute top-[58%] left-[25%] -translate-x-1/2 -translate-y-1/2 group"
                  title="Kinshasa N'Djili & Beach Ngobila"
                >
                  <div className="w-4 h-4 rounded-full bg-[#002147] animate-ping absolute"></div>
                  <div className="relative w-5 h-5 rounded-full bg-[#002147] border-2 border-white flex items-center justify-center shadow-md group-hover:scale-125 transition">
                    <Plane className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white text-slate-800 text-[10px] font-mono-code font-bold px-1.5 py-0.5 rounded border border-slate-300 shadow-xs whitespace-nowrap">
                    Kinshasa (FIH)
                  </span>
                </button>

                {/* Goma */}
                <button 
                  onClick={() => setActivePost(borderPosts[3])}
                  className="pointer-events-auto absolute top-[44%] right-[22%] -translate-x-1/2 -translate-y-1/2 group"
                  title="Goma International & Grande Barrière"
                >
                  <div className="w-4 h-4 rounded-full bg-emerald-600 animate-ping absolute"></div>
                  <div className="relative w-5 h-5 rounded-full bg-emerald-600 border-2 border-white flex items-center justify-center shadow-md group-hover:scale-125 transition">
                    <Plane className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white text-slate-800 text-[10px] font-mono-code font-bold px-1.5 py-0.5 rounded border border-slate-300 shadow-xs whitespace-nowrap">
                    Goma (GOM)
                  </span>
                </button>

                {/* Kasumbalesa */}
                <button 
                  onClick={() => setActivePost(borderPosts[1])}
                  className="pointer-events-auto absolute bottom-[18%] right-[32%] -translate-x-1/2 -translate-y-1/2 group"
                  title="Poste Frontière de Kasumbalesa"
                >
                  <div className="w-4 h-4 rounded-full bg-[#856404] animate-ping absolute"></div>
                  <div className="relative w-5 h-5 rounded-full bg-[#856404] border-2 border-white flex items-center justify-center shadow-md group-hover:scale-125 transition">
                    <Truck className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white text-slate-800 text-[10px] font-mono-code font-bold px-1.5 py-0.5 rounded border border-slate-300 shadow-xs whitespace-nowrap">
                    Kasumbalesa
                  </span>
                </button>

                {/* Matadi */}
                <button 
                  onClick={() => setActivePost(borderPosts[6])}
                  className="pointer-events-auto absolute bottom-[32%] left-[16%] -translate-x-1/2 -translate-y-1/2 group"
                  title="Port Maritime de Matadi"
                >
                  <div className="relative w-5 h-5 rounded-full bg-blue-700 border-2 border-white flex items-center justify-center shadow-md group-hover:scale-125 transition">
                    <Ship className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white text-slate-800 text-[10px] font-mono-code font-bold px-1.5 py-0.5 rounded border border-slate-300 shadow-xs whitespace-nowrap">
                    Matadi (Port)
                  </span>
                </button>
              </div>

              {/* Bottom Legend */}
              <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] text-slate-600 font-mono-code bg-white/95 p-2 rounded border border-slate-200 shadow-xs">
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span> 24h/24 Opérationnel
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#002147]"></span> Horaires Réglementés
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#856404]"></span> Contrôle Spécial
                </span>
              </div>
            </div>

            {/* Quick Live Network Summary */}
            <div className="w-full lg:w-1/3 space-y-4 text-left">
              <div className="p-4 rounded bg-white border border-slate-200 space-y-2 shadow-xs">
                <div className="text-xs font-bold text-slate-600 uppercase font-mono-code flex items-center justify-between">
                  <span>DISPOSITIF NATIONAL DGM</span>
                  <span className="text-emerald-700 font-bold">CONNECTÉ</span>
                </div>
                <div className="text-2xl font-extrabold text-[#002147]">
                  {borderPosts.length} Postes Répertoriés
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Interconnexion biométrique avec les bases centrales de Kinshasa et le système mondial ICAO 9303.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded bg-white border border-slate-200 shadow-xs">
                  <div className="text-[11px] text-slate-500 font-mono-code font-semibold">Sas E-Gates Actifs</div>
                  <div className="text-lg font-bold text-[#002147] font-mono-code">32 Portes</div>
                </div>
                <div className="p-3 rounded bg-white border border-slate-200 shadow-xs">
                  <div className="text-[11px] text-slate-500 font-mono-code font-semibold">Passages / Jour</div>
                  <div className="text-lg font-bold text-emerald-700 font-mono-code">45 000+</div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Search & Multi-Filters Toolbar */}
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-8 space-y-3 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            
            {/* Search Input */}
            <div className="relative sm:col-span-2">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.searchBorderPost}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#002147] transition"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-800"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Type Filter */}
            <div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-[#002147]"
              >
                <option value="All">{t.filterAllTypes}</option>
                <option value="Airport">{t.filterAirports}</option>
                <option value="Land">{t.filterLand}</option>
                <option value="River">{t.filterRiver}</option>
                <option value="Maritime">{t.filterMaritime}</option>
              </select>
            </div>

            {/* Country Filter */}
            <div>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-[#002147]"
              >
                <option value="All">{t.filterAllCountries}</option>
                {neighboringCountries.filter(c => c !== 'All').map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Province Filter */}
            <div>
              <select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-[#002147]"
              >
                <option value="All">{t.filterAllProvinces}</option>
                {provinces.filter(pr => pr !== 'All').map(pr => (
                  <option key={pr} value={pr}>{pr}</option>
                ))}
              </select>
            </div>

          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1 font-mono-code">
            <span className="font-semibold">{filteredPosts.length} poste(s) frontière(s) affiché(s)</span>
            {(searchTerm || selectedType !== 'All' || selectedCountry !== 'All' || selectedProvince !== 'All') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedType('All');
                  setSelectedCountry('All');
                  setSelectedProvince('All');
                  setSelectedStatus('All');
                }}
                className="text-[#002147] font-bold hover:underline"
              >
                Réinitialiser les filtres
              </button>
            )}
          </div>
        </div>

        {/* Border Posts Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post) => {
            return (
              <div
                key={post.id}
                className="bg-white border border-slate-200 hover:border-[#002147] rounded-lg p-5 shadow-xs hover:shadow-md flex flex-col justify-between transition-all group"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded bg-slate-100 border border-slate-200">
                        {getTypeIcon(post.type)}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono-code font-bold text-slate-700 px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200">
                          {post.code}
                        </span>
                        <div className="text-[11px] text-[#002147] font-bold">
                          {post.province}
                        </div>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(post.status)}`}>
                      {post.status}
                    </span>
                  </div>

                  {/* Post Name */}
                  <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-[#002147] transition">
                    {post.name}
                  </h3>

                  {/* Neighboring Country & Hours */}
                  <div className="space-y-1.5 text-xs text-slate-700 mb-4 bg-slate-50 p-3 rounded border border-slate-200">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Frontière :</span>
                      <span className="font-bold text-slate-900">{post.neighboringCountry}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Horaires :</span>
                      <span className="font-mono-code text-[#856404] font-bold">{post.operatingHours}</span>
                    </div>
                  </div>

                  {/* Services Chips */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.availableServices.slice(0, 3).map((srv, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono-code border border-slate-200">
                        {srv}
                      </span>
                    ))}
                    {post.availableServices.length > 3 && (
                      <span className="text-[10px] bg-blue-50 text-[#002147] px-1.5 py-0.5 rounded font-mono-code border border-blue-200 font-bold">
                        +{post.availableServices.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Footer */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-500 font-mono-code">
                    <span>Passages : </span>
                    <span className="text-emerald-700 font-bold">{post.todayClearanceCount.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={() => setActivePost(post)}
                    className="px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 text-xs font-semibold border border-slate-200 transition flex items-center gap-1"
                  >
                    <Info className="w-3.5 h-3.5 text-[#002147]" />
                    <span>Fiche Complète</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Post Details Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-lg p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded bg-blue-50 border border-blue-200">
                  {getTypeIcon(activePost.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono-code border border-slate-200">
                      {activePost.code}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(activePost.status)}`}>
                      {activePost.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#002147] mt-1">
                    {activePost.name}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActivePost(null)}
                className="p-1.5 rounded bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Specifications Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="text-[10px] text-slate-500 font-mono-code font-semibold">Province</div>
                <div className="text-xs font-bold text-slate-900 mt-0.5">{activePost.province}</div>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="text-[10px] text-slate-500 font-mono-code font-semibold">Frontière</div>
                <div className="text-xs font-bold text-[#856404] mt-0.5">{activePost.neighboringCountry}</div>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="text-[10px] text-slate-500 font-mono-code font-semibold">Temps Moyen</div>
                <div className="text-xs font-bold text-emerald-700 mt-0.5">{activePost.averageProcessingTimeMin} min / passager</div>
              </div>
            </div>

            {/* Services Dispatched */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#002147] uppercase tracking-wider font-mono-code">
                Services Administratifs & Équipements
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activePost.availableServices.map((srv, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 rounded bg-slate-50 border border-slate-200 text-xs text-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 font-bold" />
                    <span>{srv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency & Official Hours */}
            <div className="bg-slate-50 p-4 rounded border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-700">
                <span className="text-slate-500">Horaires d'ouverture :</span>
                <span className="font-bold text-slate-900 font-mono-code">{activePost.operatingHours}</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="text-slate-500">Ligne d'assistance du poste :</span>
                <a href={`tel:${activePost.contactEmergency}`} className="font-bold text-[#002147] font-mono-code hover:underline">
                  {activePost.contactEmergency}
                </a>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono-code border-t border-slate-200 pt-2">
                <span>Dernière mise à jour officielle :</span>
                <span>{activePost.lastOfficialUpdate}</span>
              </div>
            </div>

            {/* Modal Bottom Close */}
            <div className="pt-2">
              <button
                onClick={() => setActivePost(null)}
                className="w-full py-2.5 rounded bg-[#002147] hover:bg-[#003366] text-white text-xs font-bold transition shadow-sm"
              >
                Fermer la Fiche
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
