import React, { useState } from 'react';
import { 
  Shield, 
  Globe2, 
  PhoneCall, 
  FileCheck2, 
  Search, 
  FilePlus, 
  Menu, 
  X, 
  Lock, 
  Activity, 
  CheckCircle2, 
  ChevronDown,
  Building2,
  Eye,
  Sun
} from 'lucide-react';
import { Language, UserRole } from '../types';
import { translations } from '../locales/translations';
import { AudioSettingsWidget } from './AudioSettingsWidget';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  isAdminMode: boolean;
  onToggleAdmin: () => void;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  isHighContrast: boolean;
  onToggleHighContrast: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  activeSection,
  onNavigate,
  isAdminMode,
  onToggleAdmin,
  currentRole,
  onRoleChange,
  isHighContrast,
  onToggleHighContrast
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const t = translations[currentLang];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'fr', label: 'Français (Officiel)', flag: '🇨🇩' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'ln', label: 'Lingála', flag: '🌍' },
    { code: 'sw', label: 'Kiswahili', flag: '🌍' }
  ];

  const availableRoles: UserRole[] = [
    'Super Administrator',
    'Migration Officer',
    'Border Officer',
    'Supervisor',
    'Finance Officer',
    'Content Manager'
  ];

  const navLinks = [
    { id: 'home', label: t.navHome },
    { id: 'services', label: t.navServices },
    { id: 'traveler-portal', label: t.navTravelerPortal },
    { id: 'border-posts', label: t.navBorderPosts },
    { id: 'smart-border', label: t.navSmartBorder },
    { id: 'verify', label: t.navVerifyDoc },
    { id: 'apply', label: t.navApplyOnline },
    { id: 'track', label: t.navTrackApp },
    { id: 'appointments', label: t.navAppointments },
    { id: 'news', label: t.navNews },
    { id: 'contacts', label: t.navContacts },
    { id: 'faq', label: t.navFAQ }
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-xs transition-all">
      {/* Top Institutional State Bar */}
      <div className="bg-[#002147] border-b border-blue-950 px-3 sm:px-6 lg:px-8 py-1.5 text-xs text-slate-200">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Official Emblem & State Header */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/10 border border-white/20 text-white font-semibold uppercase tracking-wider text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
              {t.countryHeader}
            </div>
            <span className="hidden md:inline text-blue-200/50">•</span>
            <span className="hidden md:inline text-slate-300 font-medium tracking-tight text-[11px]">
              {t.ministryHeader}
            </span>
          </div>

          {/* Quick Support, Zero-Trust Pill, High Contrast Toggle & Languages */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden lg:flex items-center gap-1.5 text-emerald-300 bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-500/30 text-[11px]">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>OACI 9303 / TLS 1.3</span>
            </div>

            <a 
              href="tel:+243810001100" 
              className="flex items-center gap-1 text-[#D4AF37] hover:text-amber-200 transition font-mono-code font-medium text-[11px]"
              title="Ligne Verte d'Urgence Frontières 24/7"
            >
              <PhoneCall className="w-3 h-3 text-[#D4AF37]" />
              <span className="hidden sm:inline">Frontières :</span>
              <span className="font-bold">+243 81 000 1100</span>
            </a>

            {/* Audio Alerts & Silent Mode Toggle */}
            <AudioSettingsWidget />

            {/* High Contrast Mode Global Toggle */}
            <button
              onClick={onToggleHighContrast}
              className={`px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1.5 transition border cursor-pointer ${
                isHighContrast
                  ? 'bg-yellow-400 text-black border-yellow-300 shadow-xs'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200 border-white/20'
              }`}
              title={isHighContrast ? "Désactiver le mode contraste élevé" : "Activer le mode contraste élevé (Accessibilité WCAG)"}
              aria-label="Toggle High Contrast Mode"
            >
              <Eye className="w-3 h-3" />
              <span className="hidden sm:inline">Contraste</span>
              <span className="text-[9px] px-1 py-0.2 rounded font-mono-code font-bold uppercase bg-black/30">
                {isHighContrast ? 'ON' : 'OFF'}
              </span>
            </button>

            {/* Language Selector */}
            <div className="relative">
              <div className="flex border border-white/20 rounded p-0.5 bg-black/20">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => onLanguageChange(lang.code)}
                    className={`px-1.5 sm:px-2 py-0.5 text-[11px] font-bold rounded transition cursor-pointer ${
                      currentLang === lang.code
                        ? 'bg-white text-[#002147] shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                    title={lang.label}
                  >
                    {lang.code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Institution Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* State Heraldry & DGM Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          {/* Institutional Crest Icon */}
          <div className="w-10 h-10 bg-[#002147] flex items-center justify-center rounded shadow-xs border border-blue-900 group-hover:bg-[#003366] transition shrink-0">
            <Shield className="w-5 h-5 text-[#D4AF37]" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base md:text-lg font-extrabold text-[#002147] leading-tight tracking-tight">
                DIRECTION GÉNÉRALE DE MIGRATION
              </h1>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 border border-[#D4AF37]/50 text-[#856404] font-bold tracking-wider uppercase">
                RDC
              </span>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.15em] font-semibold">
              Frontières Sécurisées • Migration Efficace
            </p>
          </div>
        </div>

        {/* Action Shortcuts & Command Center Toggle */}
        <div className="hidden xl:flex items-center gap-2.5">
          {/* Verify Shortcut */}
          <button
            onClick={() => handleNavClick('verify')}
            className={`px-3.5 py-2 rounded text-xs font-semibold border transition flex items-center gap-1.5 cursor-pointer ${
              activeSection === 'verify'
                ? 'bg-[#002147] border-[#002147] text-white shadow-xs'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-[#002147]'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#002147]" />
            <span>{t.navVerifyDoc}</span>
          </button>

          {/* Track Shortcut */}
          <button
            onClick={() => handleNavClick('track')}
            className={`px-3.5 py-2 rounded text-xs font-semibold border transition flex items-center gap-1.5 cursor-pointer ${
              activeSection === 'track'
                ? 'bg-[#002147] border-[#002147] text-white shadow-xs'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-[#002147]'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-[#856404]" />
            <span>{t.navTrackApp}</span>
          </button>

          {/* Apply Online Primary CTA */}
          <button
            onClick={() => handleNavClick('apply')}
            className="px-4 py-2 rounded text-xs font-bold bg-[#002147] hover:bg-[#003366] text-white shadow-xs transition flex items-center gap-2 cursor-pointer"
          >
            <FilePlus className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.navApplyOnline}</span>
          </button>

          {/* Command Center / Admin Toggle Switch */}
          <div className="h-6 w-[1px] bg-slate-200 mx-1"></div>

          <div className="relative">
            <button
              onClick={onToggleAdmin}
              className={`px-3.5 py-2 rounded text-xs font-bold border flex items-center gap-2 transition cursor-pointer ${
                isAdminMode
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-300'
              }`}
              title="Accès réservé aux officiers et inspecteurs de la DGM"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isAdminMode ? 'Mode Agent Actif' : 'AGENT LOGIN'}</span>
            </button>
          </div>

          {/* If in admin mode, show role selector */}
          {isAdminMode && (
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="px-3 py-2 rounded text-xs bg-white border border-[#D4AF37] text-[#002147] font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="max-w-[130px] truncate">{currentRole}</span>
                <ChevronDown className="w-3 h-3 text-slate-500" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded shadow-xl py-1 z-50">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    Rôle Opérationnel (RBAC)
                  </div>
                  {availableRoles.map((role) => (
                    <button
                      key={role}
                      onClick={() => {
                        onRoleChange(role);
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-50 transition cursor-pointer ${
                        currentRole === role ? 'text-[#002147] font-bold bg-slate-100' : 'text-slate-700'
                      }`}
                    >
                      <span>{role}</span>
                      {currentRole === role && <CheckCircle2 className="w-3.5 h-3.5 text-[#002147]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2">
          {/* Quick mobile High Contrast toggle */}
          <button
            onClick={onToggleHighContrast}
            className={`p-2.5 rounded border text-xs min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer ${
              isHighContrast ? 'bg-yellow-400 text-black border-yellow-400' : 'bg-slate-100 text-slate-700 border-slate-300'
            }`}
            title="Contraste Élevé"
            aria-label="Contraste Élevé"
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleAdmin}
            className={`p-2.5 rounded border text-xs min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer ${
              isAdminMode ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-100 border-slate-300 text-slate-700'
            }`}
            title="Espace Agent"
            aria-label="Espace Agent"
          >
            <Lock className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded bg-slate-100 border border-slate-300 text-slate-700 hover:text-slate-900 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Menu principal"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Primary Navigation Ribbon (Desktop) */}
      <nav className="hidden xl:block bg-white border-t border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`py-3 text-[13px] font-semibold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
                    isActive
                      ? 'text-[#002147] border-[#002147]'
                      : 'text-slate-600 hover:text-[#002147] border-transparent'
                  }`}
                >
                  {link.label.toUpperCase()}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-code pl-4 py-3">
            <Activity className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-[11px] text-emerald-700 font-bold">SYSTÈMES OPÉRATIONNELS</span>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto shadow-lg">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100">
            <button
              onClick={() => handleNavClick('apply')}
              className="py-3 px-3 rounded bg-[#002147] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs min-h-[44px] cursor-pointer"
            >
              <FilePlus className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.navApplyOnline}</span>
            </button>
            <button
              onClick={() => handleNavClick('verify')}
              className="py-3 px-3 rounded bg-slate-100 border border-slate-200 text-[#002147] font-semibold text-xs flex items-center justify-center gap-1.5 min-h-[44px] cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>{t.navVerifyDoc}</span>
            </button>
          </div>

          {/* High Contrast Mode in Mobile Menu */}
          <button
            onClick={onToggleHighContrast}
            className={`w-full py-3 px-3 rounded text-xs font-bold flex items-center justify-between border min-h-[44px] cursor-pointer ${
              isHighContrast ? 'bg-yellow-400 text-black border-yellow-300' : 'bg-slate-50 text-slate-800 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>Mode Contraste Élevé (WCAG AAA)</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-black/20 font-mono-code font-bold">
              {isHighContrast ? 'ACTIF' : 'INACTIF'}
            </span>
          </button>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-3 py-3 rounded text-xs font-medium transition min-h-[44px] flex items-center cursor-pointer ${
                  activeSection === link.id
                    ? 'bg-slate-100 text-[#002147] font-bold border-l-4 border-[#002147]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {isAdminMode && (
            <div className="pt-3 border-t border-slate-200">
              <p className="text-[11px] font-bold text-[#002147] mb-1.5 uppercase">Rôle Agent Actif</p>
              <select
                value={currentRole}
                onChange={(e) => onRoleChange(e.target.value as UserRole)}
                className="w-full bg-slate-50 border border-slate-300 rounded p-3 text-xs text-slate-900 min-h-[44px]"
              >
                {availableRoles.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
