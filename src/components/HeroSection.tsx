import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  FileCheck2, 
  MapPin, 
  QrCode, 
  Scan, 
  Fingerprint, 
  Plane, 
  Sparkles, 
  CheckCircle, 
  Lock, 
  Compass, 
  Users, 
  Clock, 
  ExternalLink,
  ChevronRight,
  Landmark
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../locales/translations';

interface HeroSectionProps {
  currentLang: Language;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLang, onNavigate }) => {
  const t = translations[currentLang];
  const [activeTab, setActiveTab] = useState<'egate' | 'passport' | 'network'>('egate');

  return (
    <section className="relative overflow-hidden bg-[#002147] text-white border-b border-slate-800 py-12 md:py-16">
      {/* Background Decorative Radial Gold & Sovereign Geometry */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_70%_20%,_#D4AF37_0%,_transparent_50%)] pointer-events-none" />
      <div className="absolute right-[-5%] top-0 h-full w-[50%] flex items-center justify-end pointer-events-none opacity-5">
        <svg viewBox="0 0 400 400" className="h-[120%] text-white fill-current">
          <path d="M200 0L245 155H400L275 250L320 400L200 305L80 400L125 250L0 155H155L200 0Z" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Institutional Pitch & Action Buttons */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* National Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 border border-white/15 text-slate-200 text-xs font-semibold shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span className="tracking-wide uppercase text-[11px] font-mono-code text-[#D4AF37]">{t.heroBadge}</span>
            </div>

            {/* Main Headline with Gold Border Accent */}
            <div className="border-l-4 border-[#D4AF37] pl-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight font-sans">
                {t.heroTitle1}
                <br />
                <span className="font-extrabold text-[#D4AF37]">
                  {t.heroTitle2}
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed font-normal">
              {t.heroSubtitle}
            </p>

            {/* Official Primary Action Group */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('services')}
                className="bg-white hover:bg-slate-100 text-[#002147] px-6 py-3 font-bold text-sm flex items-center gap-2 rounded shadow-xl transition group"
              >
                <span>{t.heroBtnServices.toUpperCase()}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('traveler-portal')}
                className="bg-transparent border border-white/30 text-white px-5 py-3 font-bold text-sm rounded hover:bg-white/10 transition flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-[#D4AF37]" />
                <span>{t.heroBtnTravelReq}</span>
              </button>

              <button
                onClick={() => onNavigate('verify')}
                className="bg-transparent border border-white/20 text-slate-200 hover:text-white px-4 py-3 font-semibold text-sm rounded hover:bg-white/5 transition flex items-center gap-2"
              >
                <FileCheck2 className="w-4 h-4 text-[#D4AF37]" />
                <span>{t.heroBtnVerify}</span>
              </button>
            </div>

            {/* Key Official Trust Metrics */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white/5 p-3 rounded border border-white/10">
                <div className="text-xl font-bold text-white font-mono-code">54+</div>
                <div className="text-[11px] text-slate-300 font-medium leading-snug">{t.heroStatBorderPosts}</div>
              </div>
              <div className="bg-white/5 p-3 rounded border border-white/10">
                <div className="text-xl font-bold text-emerald-400 font-mono-code">&lt; 30s</div>
                <div className="text-[11px] text-slate-300 font-medium leading-snug">{t.heroStatClearanceSpeed}</div>
              </div>
              <div className="bg-white/5 p-3 rounded border border-white/10">
                <div className="text-xl font-bold text-[#D4AF37] font-mono-code">100%</div>
                <div className="text-[11px] text-slate-300 font-medium leading-snug">{t.heroStatSecurityCompliance}</div>
              </div>
              <div className="bg-white/5 p-3 rounded border border-white/10">
                <div className="text-xl font-bold text-white font-mono-code">48h</div>
                <div className="text-[11px] text-slate-300 font-medium leading-snug">{t.heroStatEVisaSpeed}</div>
              </div>
            </div>
          </div>

          {/* Right Column: Next-Gen Interactive Border Control Visualizer */}
          <div className="lg:col-span-5">
            <div className="relative rounded-lg bg-white/5 backdrop-blur-md border border-white/10 p-5 shadow-2xl">
              
              {/* Header inside device card */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-xs font-bold text-white uppercase tracking-wider font-mono-code">
                    DGM SMART-GATE V4.2
                  </span>
                </div>
                <div className="flex gap-1 bg-black/30 p-1 rounded border border-white/10 text-[11px]">
                  <button
                    onClick={() => setActiveTab('egate')}
                    className={`px-2.5 py-1 rounded transition ${activeTab === 'egate' ? 'bg-[#D4AF37] text-[#002147] font-bold' : 'text-slate-300 hover:text-white'}`}
                  >
                    E-Gate
                  </button>
                  <button
                    onClick={() => setActiveTab('passport')}
                    className={`px-2.5 py-1 rounded transition ${activeTab === 'passport' ? 'bg-[#D4AF37] text-[#002147] font-bold' : 'text-slate-300 hover:text-white'}`}
                  >
                    E-Passport
                  </button>
                  <button
                    onClick={() => setActiveTab('network')}
                    className={`px-2.5 py-1 rounded transition ${activeTab === 'network' ? 'bg-[#D4AF37] text-[#002147] font-bold' : 'text-slate-300 hover:text-white'}`}
                  >
                    Frontières
                  </button>
                </div>
              </div>

              {/* Dynamic Viewport */}
              {activeTab === 'egate' && (
                <div className="space-y-4">
                  {/* Gate Visual Screen */}
                  <div className="relative h-56 rounded bg-black/40 border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
                    {/* Background Radar Line */}
                    <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:16px_16px]"></div>

                    {/* Top status */}
                    <div className="relative flex justify-between items-center text-xs">
                      <span className="px-2 py-0.5 rounded bg-white/10 border border-white/20 text-slate-200 font-mono-code text-[11px]">
                        FIH-NDJILI #G04
                      </span>
                      <span className="text-emerald-400 font-mono-code flex items-center gap-1 font-bold text-[11px]">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                        PASSAGE AUTORISÉ
                      </span>
                    </div>

                    {/* Center Biometric Simulation */}
                    <div className="relative flex items-center justify-center gap-6 my-auto">
                      <div className="relative w-20 h-20 rounded-full border-2 border-dashed border-[#D4AF37] flex items-center justify-center bg-white/5 p-2">
                        <Fingerprint className="w-10 h-10 text-[#D4AF37] animate-pulse" />
                        <div className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[9px] font-black rounded-full w-5 h-5 flex items-center justify-center">
                          OK
                        </div>
                      </div>

                      <div className="space-y-1 text-left">
                        <div className="text-[11px] text-slate-300 font-mono-code">VOYAGEUR: CERTIFIÉ</div>
                        <div className="text-xs font-bold text-white uppercase">PASSAGER BIOMÉTRIQUE</div>
                        <div className="text-[10px] text-emerald-400 font-mono-code">ICAO PKI: VALIDÉ</div>
                        <div className="text-[10px] text-slate-400 font-mono-code">DURÉE CONTRÔLE: 18 SEC</div>
                      </div>
                    </div>

                    {/* Bottom Indicator */}
                    <div className="relative flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-2 font-mono-code">
                      <span>INTERPOL I-24/7 : CLEAR</span>
                      <span>E-VISA CLEARANCE : OK</span>
                    </div>
                  </div>

                  {/* Quick interactive action below */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => onNavigate('apply')}
                      className="p-2.5 rounded bg-[#D4AF37] hover:bg-[#c5a028] text-[#002147] font-bold transition flex items-center justify-center gap-1.5"
                    >
                      <span>Obtenir mon E-Visa</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onNavigate('border-posts')}
                      className="p-2.5 rounded bg-white/10 border border-white/20 hover:bg-white/15 text-white font-medium transition flex items-center justify-center gap-1.5"
                    >
                      <span>Voir les 54 Postes</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'passport' && (
                <div className="space-y-4">
                  {/* Digital Passport Preview */}
                  <div className="h-56 rounded bg-gradient-to-br from-[#002147] to-black/60 border border-[#D4AF37]/50 p-4 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <Landmark className="w-5 h-5 text-[#D4AF37]" />
                        <div>
                          <div className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">RÉPUBLIQUE DÉMOCRATIQUE DU CONGO</div>
                          <div className="text-[9px] text-slate-300">PASSEPORT BIOMÉTRIQUE OFFICIEL</div>
                        </div>
                      </div>
                      <Scan className="w-4 h-4 text-slate-300" />
                    </div>

                    <div className="grid grid-cols-3 gap-2 items-center my-auto">
                      <div className="w-16 h-20 rounded bg-black/40 border border-white/20 flex flex-col items-center justify-center p-1 text-center">
                        <Users className="w-6 h-6 text-slate-300" />
                        <span className="text-[8px] text-slate-400 mt-1">PHOTO ICAO</span>
                      </div>
                      <div className="col-span-2 space-y-1 text-left">
                        <div className="text-[11px] font-bold text-white">CITOYEN / VOYAGEUR</div>
                        <div className="text-[9px] text-slate-300 font-mono-code">DOC NO: OP-2026-CD-0918</div>
                        <div className="text-[9px] text-slate-300 font-mono-code">NATIONALITÉ: CONGOLAISE (COD)</div>
                        <div className="text-[9px] text-emerald-400 font-mono-code">PUCE SÉCURISÉE: ACTIVE</div>
                      </div>
                    </div>

                    <div className="bg-black/60 p-1.5 rounded text-[8px] font-mono-code text-slate-300 tracking-widest truncate border border-white/10">
                      P&lt;CODMUTOMBO&lt;&lt;JEAN&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;OP20268849
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigate('appointments')}
                    className="w-full py-2.5 rounded bg-[#D4AF37] hover:bg-[#c5a028] text-[#002147] font-bold text-xs transition flex items-center justify-center gap-2"
                  >
                    <span>Prendre rendez-vous pour capture passeport</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {activeTab === 'network' && (
                <div className="space-y-4">
                  <div className="h-56 rounded bg-black/40 border border-white/10 p-3 flex flex-col justify-between">
                    <div className="text-xs font-bold text-slate-200 flex items-center justify-between border-b border-white/10 pb-2">
                      <span>RADAR DES FRONTIÈRES NATIONALES</span>
                      <span className="text-[10px] text-emerald-400 font-mono-code">LIVE TELEMETRY</span>
                    </div>

                    <div className="space-y-2 my-auto">
                      <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/10 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                          <span className="font-semibold text-white">N'Djili Airport (Kinshasa)</span>
                        </div>
                        <span className="text-[11px] text-emerald-400 font-mono-code">FLUIDE (24/7)</span>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/10 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                          <span className="font-semibold text-white">Kasumbalesa (Haut-Katanga)</span>
                        </div>
                        <span className="text-[11px] text-emerald-400 font-mono-code">24/7 ACTIF</span>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/10 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                          <span className="font-semibold text-white">Grande Barrière (Goma)</span>
                        </div>
                        <span className="text-[11px] text-blue-300 font-mono-code">06H - 22H</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-400 font-mono-code text-center">
                      DERNIÈRE SYNCHRONISATION : 08:30 GMT+1
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigate('border-posts')}
                    className="w-full py-2.5 rounded bg-white hover:bg-slate-100 text-[#002147] font-bold text-xs transition flex items-center justify-center gap-2"
                  >
                    <span>Consulter la carte interactive complète</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
