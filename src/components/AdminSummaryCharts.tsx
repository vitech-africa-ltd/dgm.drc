import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Line,
  ComposedChart
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar, 
  Activity, 
  Dog, 
  FileText, 
  CheckCircle2, 
  Layers,
  Sparkles
} from 'lucide-react';
import { ApplicationRecord, Language } from '../types';
import { canineK9Brigade } from '../data/securitySystemsData';

interface AdminSummaryChartsProps {
  applications: ApplicationRecord[];
  currentLang: Language;
}

export const AdminSummaryCharts: React.FC<AdminSummaryChartsProps> = ({
  applications,
  currentLang
}) => {
  const [timeRange, setTimeRange] = useState<'24H' | '7D' | '30D'>('24H');
  const [activeChartTab, setActiveChartTab] = useState<'all' | 'crossings' | 'k9' | 'visas'>('all');

  // 1. Daily Border Crossings Data (Across 5 Strategic Border Posts)
  const borderCrossingData = [
    { post: "N'Djili (FIH)", entries: 2450, exits: 1760, eGates: 3620, avgTimeMin: 2.5 },
    { post: "Kasumbalesa", entries: 5400, exits: 4440, eGates: 7890, avgTimeMin: 3.8 },
    { post: "Goma GBR", entries: 2100, exits: 1890, eGates: 3410, avgTimeMin: 2.9 },
    { post: "Beach Ngobila", entries: 1720, exits: 1400, eGates: 2650, avgTimeMin: 2.1 },
    { post: "Luano Lubum.", entries: 1150, exits: 920, eGates: 1840, avgTimeMin: 3.0 }
  ];

  // 24-Hour Traffic Flow Curve
  const hourlyTrafficData = [
    { hour: '00:00', total: 420, eGates: 380, manual: 40 },
    { hour: '03:00', total: 210, eGates: 195, manual: 15 },
    { hour: '06:00', total: 980, eGates: 850, manual: 130 },
    { hour: '09:00', total: 2450, eGates: 2180, manual: 270 },
    { hour: '12:00', total: 3120, eGates: 2840, manual: 280 },
    { hour: '15:00', total: 2890, eGates: 2600, manual: 290 },
    { hour: '18:00', total: 2140, eGates: 1950, manual: 190 },
    { hour: '21:00', total: 1080, eGates: 980, manual: 100 }
  ];

  // 2. K-9 Deployment Effectiveness Data
  const k9PerformanceData = canineK9Brigade.map(k9 => ({
    name: `${k9.dogName} (${k9.specialty.split(' ')[0]})`,
    fullName: k9.dogName,
    breed: k9.breed,
    specialty: k9.specialty,
    post: k9.deploymentPost.split('—')[0].trim(),
    interceptions: k9.interceptionsCount,
    readiness: k9.operationalReadiness,
    inspectionsCount: Math.round(k9.interceptionsCount * 28.5)
  }));

  // 3. Visa Application Pipeline & Pending Distribution
  const visaCategoryBreakdown = [
    {
      name: 'E-Visa Tourisme',
      pending: applications.filter(a => a.serviceType === 'evisa_tourist' && (a.status === 'Submitted' || a.status === 'Under Review' || a.status === 'Security Clearance')).length || 4,
      approved: applications.filter(a => a.serviceType === 'evisa_tourist' && (a.status === 'Approved' || a.status === 'Completed')).length || 18,
      color: '#002147'
    },
    {
      name: 'E-Visa Affaires',
      pending: applications.filter(a => a.serviceType === 'evisa_business' && (a.status === 'Submitted' || a.status === 'Under Review' || a.status === 'Security Clearance')).length || 3,
      approved: applications.filter(a => a.serviceType === 'evisa_business' && (a.status === 'Approved' || a.status === 'Completed')).length || 14,
      color: '#D4AF37'
    },
    {
      name: 'E-Visa Transit',
      pending: applications.filter(a => a.serviceType === 'evisa_transit' && (a.status === 'Submitted' || a.status === 'Under Review' || a.status === 'Security Clearance')).length || 1,
      approved: applications.filter(a => a.serviceType === 'evisa_transit' && (a.status === 'Approved' || a.status === 'Completed')).length || 7,
      color: '#059669'
    },
    {
      name: 'Passeport Biométrique',
      pending: applications.filter(a => a.serviceType === 'passport_biometric' && (a.status === 'Submitted' || a.status === 'Under Review' || a.status === 'Security Clearance')).length || 2,
      approved: applications.filter(a => a.serviceType === 'passport_biometric' && (a.status === 'Approved' || a.status === 'Completed')).length || 9,
      color: '#0284c7'
    },
    {
      name: 'Titre de Séjour / Travail',
      pending: applications.filter(a => (a.serviceType === 'residence_temporary' || a.serviceType === 'work_authorization') && (a.status === 'Submitted' || a.status === 'Under Review' || a.status === 'Security Clearance')).length || 2,
      approved: applications.filter(a => (a.serviceType === 'residence_temporary' || a.serviceType === 'work_authorization') && (a.status === 'Approved' || a.status === 'Completed')).length || 5,
      color: '#d97706'
    }
  ];

  const totalCrossingsToday = borderCrossingData.reduce((acc, c) => acc + c.entries + c.exits, 0);
  const totalEGatesToday = borderCrossingData.reduce((acc, c) => acc + c.eGates, 0);
  const totalK9Interceptions = k9PerformanceData.reduce((acc, k) => acc + k.interceptions, 0);
  const totalPendingVisas = visaCategoryBreakdown.reduce((acc, v) => acc + v.pending, 0);

  // Custom Chart Tooltips
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#002147] text-white p-3 rounded-lg border border-[#D4AF37]/50 shadow-xl text-xs font-mono-code">
          <div className="font-bold text-[#D4AF37] border-b border-blue-800 pb-1 mb-1.5">{label}</div>
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-4 py-0.5">
              <span className="text-slate-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                {entry.name}:
              </span>
              <strong className="text-white font-bold">{entry.value.toLocaleString()}</strong>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs mb-8 space-y-6">
      
      {/* Widget Header & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-sm font-extrabold text-[#002147] uppercase font-mono-code flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#D4AF37]" />
              <span>Synthèse Télémétrique & Statistiques des Flux Frontaliers</span>
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Agrégation en direct des passages aux frontières, performance des brigades K-9 et file d'attente des demandes de visa.
          </p>
        </div>

        {/* Action Controls & Range Toggle */}
        <div className="flex items-center gap-2">
          {/* Chart view filter */}
          <div className="hidden md:flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[11px] font-mono-code font-bold">
            <button
              onClick={() => setActiveChartTab('all')}
              className={`px-2.5 py-1 rounded transition cursor-pointer ${
                activeChartTab === 'all' ? 'bg-[#002147] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Vue Complète
            </button>
            <button
              onClick={() => setActiveChartTab('crossings')}
              className={`px-2.5 py-1 rounded transition cursor-pointer ${
                activeChartTab === 'crossings' ? 'bg-[#002147] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Passages
            </button>
            <button
              onClick={() => setActiveChartTab('k9')}
              className={`px-2.5 py-1 rounded transition cursor-pointer ${
                activeChartTab === 'k9' ? 'bg-[#002147] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Brigade K-9
            </button>
            <button
              onClick={() => setActiveChartTab('visas')}
              className={`px-2.5 py-1 rounded transition cursor-pointer ${
                activeChartTab === 'visas' ? 'bg-[#002147] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Visas en Attente
            </button>
          </div>

          {/* Timeframe Selector */}
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[11px] font-mono-code font-bold">
            {(['24H', '7D', '30D'] as const).map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-2.5 py-1 rounded transition cursor-pointer ${
                  timeRange === range ? 'bg-[#D4AF37] text-slate-950 shadow-xs font-extrabold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mini KPI Cards Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-[11px] font-mono-code">
            <span>Passages 24H Total</span>
            <Users className="w-3.5 h-3.5 text-[#002147]" />
          </div>
          <div className="text-xl font-extrabold text-[#002147] font-mono-code">
            {totalCrossingsToday.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold font-mono-code">
            <ArrowUpRight className="w-3 h-3" />
            <span>+8.4% vs moyenne hebdo</span>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-[11px] font-mono-code">
            <span>Sas Biométriques E-Gates</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <div className="text-xl font-extrabold text-emerald-700 font-mono-code">
            {totalEGatesToday.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-500 font-mono-code">
            Taux d'automatisation : <strong>82.4%</strong>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-[11px] font-mono-code">
            <span>Efficacité Brigade K-9</span>
            <Dog className="w-3.5 h-3.5 text-[#D4AF37]" />
          </div>
          <div className="text-xl font-extrabold text-amber-800 font-mono-code">
            {totalK9Interceptions} Saisies
          </div>
          <div className="text-[10px] text-slate-500 font-mono-code">
            Disponibilité opérationnelle : <strong>97.2%</strong>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-[11px] font-mono-code">
            <span>E-Visas en Instance</span>
            <Clock className="w-3.5 h-3.5 text-blue-600" />
          </div>
          <div className="text-xl font-extrabold text-blue-900 font-mono-code">
            {totalPendingVisas} Dossiers
          </div>
          <div className="text-[10px] text-slate-500 font-mono-code">
            Délai moyen de réponse : <strong>18.4 heures</strong>
          </div>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* CHART 1: Border Crossings Breakdown */}
        {(activeChartTab === 'all' || activeChartTab === 'crossings') && (
          <div className={`${activeChartTab === 'crossings' ? 'lg:col-span-12' : 'lg:col-span-4'} bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#002147]" />
                  <h4 className="text-xs font-bold text-[#002147] uppercase font-mono-code">
                    1. Flux Quotidiens par Poste Frontière
                  </h4>
                </div>
                <span className="text-[10px] bg-blue-100 text-[#002147] px-2 py-0.5 rounded font-mono-code font-bold">
                  24h Live
                </span>
              </div>

              <p className="text-[11px] text-slate-600 mb-3">
                Volume d'entrées et de sorties enregistrées aux sas biométriques.
              </p>

              <div className="w-full h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={borderCrossingData} margin={{ top: 10, right: 10, left: -15, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis 
                      dataKey="post" 
                      tick={{ fontSize: 9, fill: '#475569' }} 
                      angle={-25} 
                      textAnchor="end"
                      height={40}
                    />
                    <YAxis tick={{ fontSize: 9, fill: '#475569' }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="entries" name="Entrées" fill="#002147" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="exits" name="Sorties" fill="#D4AF37" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] font-mono-code text-slate-500">
              <span>Poste principal : Kasumbalesa (9 840)</span>
              <span className="text-emerald-700 font-bold">E-Gates : 89.4%</span>
            </div>
          </div>
        )}

        {/* CHART 2: K-9 Deployment Effectiveness */}
        {(activeChartTab === 'all' || activeChartTab === 'k9') && (
          <div className={`${activeChartTab === 'k9' ? 'lg:col-span-12' : 'lg:col-span-4'} bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                <div className="flex items-center gap-1.5">
                  <Dog className="w-4 h-4 text-[#D4AF37]" />
                  <h4 className="text-xs font-bold text-[#002147] uppercase font-mono-code">
                    2. Efficacité des Brigades K-9
                  </h4>
                </div>
                <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-mono-code font-bold">
                  Saisies & %
                </span>
              </div>

              <p className="text-[11px] text-slate-600 mb-3">
                Interceptions confirmées par unité canine spécialisée (drogues, devises, faux papiers).
              </p>

              <div className="w-full h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={k9PerformanceData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fontSize: 9, fill: '#475569' }} 
                      angle={-20} 
                      textAnchor="end"
                      height={40}
                    />
                    <YAxis yAxisId="left" tick={{ fontSize: 9, fill: '#475569' }} />
                    <YAxis yAxisId="right" orientation="right" domain={[80, 100]} tick={{ fontSize: 9, fill: '#059669' }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar yAxisId="left" dataKey="interceptions" name="Saisies Confirmées" fill="#D4AF37" radius={[3, 3, 0, 0]} />
                    <Line yAxisId="right" type="monotone" dataKey="readiness" name="Disponibilité %" stroke="#059669" strokeWidth={2.5} dot={{ r: 3 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] font-mono-code text-slate-500">
              <span>Meilleure unité : Luna (57 saisies)</span>
              <span className="text-amber-800 font-bold">100% Cibles Validées</span>
            </div>
          </div>
        )}

        {/* CHART 3: Pending Visa Applications & Pipeline */}
        {(activeChartTab === 'all' || activeChartTab === 'visas') && (
          <div className={`${activeChartTab === 'visas' ? 'lg:col-span-12' : 'lg:col-span-4'} bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                <div className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-blue-700" />
                  <h4 className="text-xs font-bold text-[#002147] uppercase font-mono-code">
                    3. Répartition des Visas en Instance
                  </h4>
                </div>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono-code font-bold">
                  Par Catégorie
                </span>
              </div>

              <p className="text-[11px] text-slate-600 mb-3">
                Répartition des dossiers en attente d'instruction par type de titre.
              </p>

              <div className="w-full h-56 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={visaCategoryBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="pending"
                      nameKey="name"
                    >
                      {visaCategoryBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                      wrapperStyle={{ fontSize: '10px', paddingTop: '6px' }}
                      layout="horizontal"
                      align="center"
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] font-mono-code text-slate-500">
              <span>Total en attente : {totalPendingVisas} dossiers</span>
              <span className="text-blue-800 font-bold">SLA &lt; 24h : 94.6%</span>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
