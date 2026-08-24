import React from 'react';
import { 
  Shield, 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  Lock, 
  Globe2, 
  FileText, 
  ArrowUp,
  Scale
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../locales/translations';

interface FooterProps {
  currentLang: Language;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onNavigate }) => {
  const t = translations[currentLang];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#002147] border-t-4 border-[#D4AF37] text-slate-300 text-xs relative">
      
      {/* Top Banner with Coat of Arms / National Emblem reference */}
      <div className="border-b border-blue-900/60 bg-[#001a38] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-white/10 border border-white/20 flex items-center justify-center shadow">
              <Shield className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <div className="text-white font-extrabold text-sm tracking-wide">
                RÉPUBLIQUE DÉMOCRATIQUE DU CONGO
              </div>
              <div className="text-[11px] text-[#D4AF37] font-mono-code font-bold">
                Direction Générale de Migration (DGM)
              </div>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <div className="text-xs italic text-slate-200 font-medium">
              « Justice - Paix - Travail »
            </div>
            <div className="text-[10px] text-slate-400 font-mono-code">
              {t.siteSignature}
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left">
          
          {/* Col 1: About & Institutional Mission */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-sm">
              Mission Institutionnelle de la DGM
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Service public officiel de la République Démocratique du Congo chargé de l'exécution de la politique gouvernementale en matière d'immigration, d'émigration, de police des frontières et de séjour des étrangers.
            </p>

            <div className="space-y-2 text-xs pt-1">
              <div className="flex items-center gap-2 text-slate-200">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>65, Boulevard du 30 Juin, Kinshasa - Gombe</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Phone className="w-4 h-4 text-blue-300 shrink-0" />
                <span className="font-mono-code font-semibold">+243 81 000 0000 / +243 99 000 0000</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Mail className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>contact@dgm.gouv.cd</span>
              </div>
            </div>
          </div>

          {/* Col 2: Services aux Voyageurs */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-mono-code border-b border-blue-900/80 pb-1.5">
              {t.navServices}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('apply')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Demande d'E-Visa en Ligne
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verify')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Vérification de Document
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('track')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Suivi de Dossier en Direct
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('appointments')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Rendez-vous Biométrie
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('traveler-portal')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Guide d'Entrée & E-Gates
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Frontières & Réseau */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-mono-code border-b border-blue-900/80 pb-1.5">
              {t.navBorderPosts}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('border-posts')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Aéroport N'Djili (Kinshasa)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('border-posts')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Poste de Kasumbalesa
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('border-posts')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Aéroport International de Goma
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('border-posts')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Beach Ngobila (Kinshasa)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Toutes les Délégations
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Conformité & Légalité */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-mono-code border-b border-blue-900/80 pb-1.5">
              Sécurité & Légalité
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('news')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Décrets & Textes Officiels
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faq')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Droits & Taxes du Trésor
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#D4AF37] transition text-left text-slate-300">
                  Signalement d'Incidents
                </button>
              </li>
              <li>
                <span className="text-slate-400 font-mono-code block">Norme OACI / ICAO 9303</span>
              </li>
              <li>
                <span className="text-slate-400 font-mono-code block">Zero Trust PKI Ready</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Sub-Footer */}
      <div className="border-t border-blue-950 bg-[#001833] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="text-[11px] text-slate-400">
            © {new Date().getFullYear()} Direction Générale de Migration (DGM) — République Démocratique du Congo. Tous droits réservés.
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-emerald-300 font-mono-code flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-400" /> Plateforme Gouvernementale Sécurisée
            </span>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border border-white/20 transition"
              title="Haut de page"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
};
