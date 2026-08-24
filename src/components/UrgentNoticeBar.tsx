import React, { useState, useEffect, useMemo } from 'react';
import { 
  AlertTriangle, 
  ChevronRight, 
  ChevronLeft, 
  Bell, 
  ShieldAlert, 
  Sparkles, 
  X, 
  Clock, 
  Flame, 
  ArrowUpDown, 
  Pause, 
  Play, 
  Sliders, 
  RotateCcw,
  CheckCircle2,
  AlertOctagon,
  Info
} from 'lucide-react';
import { NoticeBulletin, Language } from '../types';
import { translations } from '../locales/translations';
import { soundManager } from '../utils/audioAlerts';

interface UrgentNoticeBarProps {
  notices: NoticeBulletin[];
  currentLang: Language;
  onOpenNoticeModal: (notice?: NoticeBulletin) => void;
  isAdmin?: boolean;
}

// Severity Hierarchy Weights (Lower number = Higher Criticality)
const SEVERITY_WEIGHTS: Record<NoticeBulletin['level'], number> = {
  Urgent: 1,       // Critical
  Alert: 2,        // High
  Maintenance: 3,  // Medium
  Information: 4   // Low
};

export const UrgentNoticeBar: React.FC<UrgentNoticeBarProps> = ({
  notices,
  currentLang,
  onOpenNoticeModal,
  isAdmin = false
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [sortBySeverity, setSortBySeverity] = useState(true);
  const [autoDismissSeconds, setAutoDismissSeconds] = useState(8);
  const [secondsRemaining, setSecondsRemaining] = useState(autoDismissSeconds);
  const [dismissedNoticeIds, setDismissedNoticeIds] = useState<string[]>([]);
  const [showSettingsPopover, setShowSettingsPopover] = useState(false);

  const t = translations[currentLang];

  // Process and sort notices according to severity priority and dismissed state
  const activeNotices = useMemo(() => {
    let filtered = notices.filter(n => !dismissedNoticeIds.includes(n.id));
    if (sortBySeverity) {
      filtered = [...filtered].sort((a, b) => {
        const weightA = SEVERITY_WEIGHTS[a.level] || 99;
        const weightB = SEVERITY_WEIGHTS[b.level] || 99;
        return weightA - weightB;
      });
    }
    return filtered;
  }, [notices, dismissedNoticeIds, sortBySeverity]);

  // Adjust index if out of bounds after filtering
  useEffect(() => {
    if (currentIndex >= activeNotices.length) {
      setCurrentIndex(0);
    }
  }, [activeNotices.length, currentIndex]);

  // Auto-Dismissal Timer Countdown & Slide Transition Effect
  useEffect(() => {
    if (activeNotices.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setSecondsRemaining(prev => {
        if (prev <= 1) {
          setCurrentIndex(curr => (curr + 1) % activeNotices.length);
          return autoDismissSeconds;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeNotices.length, isPaused, autoDismissSeconds]);

  // Reset seconds remaining when user changes slide manually
  const handleSlideChange = (newIndex: number) => {
    setCurrentIndex(newIndex);
    setSecondsRemaining(autoDismissSeconds);
  };

  const handleDismissCurrent = (e: React.MouseEvent, noticeId: string) => {
    e.stopPropagation();
    setDismissedNoticeIds(prev => [...prev, noticeId]);
  };

  const handleRestoreAll = () => {
    setDismissedNoticeIds([]);
  };

  if (!activeNotices.length) {
    if (dismissedNoticeIds.length > 0) {
      return (
        <div className="w-full bg-[#FFF9E6] border-b border-[#F0D080] text-[#856404] px-4 py-1.5 flex items-center justify-between text-xs">
          <span className="font-mono-code">Toutes les alertes urgentes ont été masquées ({dismissedNoticeIds.length} avis).</span>
          <button
            onClick={handleRestoreAll}
            className="flex items-center gap-1 font-bold text-[#002147] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurer les alertes</span>
          </button>
        </div>
      );
    }
    return null;
  }

  const currentNotice = activeNotices[currentIndex];
  const title = currentLang === 'en' ? currentNotice.titleEn : currentNotice.titleFr;
  const summary = currentLang === 'en' ? currentNotice.summaryEn : currentNotice.summaryFr;

  // Severity visual styles
  const getSeverityBadge = (level: NoticeBulletin['level']) => {
    switch (level) {
      case 'Urgent':
        return {
          badgeClass: 'bg-rose-600 text-white border-rose-700',
          dotClass: 'bg-rose-600',
          label: 'CRITIQUE / URGENT',
          icon: <AlertOctagon className="w-3 h-3 text-rose-600" />
        };
      case 'Alert':
        return {
          badgeClass: 'bg-amber-500 text-slate-950 border-amber-600 font-extrabold',
          dotClass: 'bg-amber-600',
          label: 'ALERTE SÉCURITÉ',
          icon: <AlertTriangle className="w-3 h-3 text-amber-600" />
        };
      case 'Maintenance':
        return {
          badgeClass: 'bg-blue-600 text-white border-blue-700',
          dotClass: 'bg-blue-600',
          label: 'MAINTENANCE',
          icon: <Clock className="w-3 h-3 text-blue-600" />
        };
      default:
        return {
          badgeClass: 'bg-slate-700 text-white border-slate-800',
          dotClass: 'bg-slate-600',
          label: 'INFORMATION',
          icon: <Info className="w-3 h-3 text-slate-600" />
        };
    }
  };

  const severityInfo = getSeverityBadge(currentNotice.level);
  const progressPercent = ((autoDismissSeconds - secondsRemaining) / autoDismissSeconds) * 100;

  return (
    <div 
      className={`w-full border-b text-left relative transition-colors ${
        currentNotice.level === 'Urgent' 
          ? 'bg-rose-50 border-rose-300 text-rose-950' 
          : 'bg-[#FFF9E6] border-[#F0D080] text-[#856404]'
      }`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top Countdown Progress Line */}
      <div className="w-full h-0.5 bg-black/10 overflow-hidden absolute top-0 inset-x-0">
        <div 
          className={`h-full transition-all duration-1000 ${
            currentNotice.level === 'Urgent' ? 'bg-rose-600' : 'bg-[#D4AF37]'
          }`}
          style={{ width: `${isPaused ? progressPercent : ((autoDismissSeconds - secondsRemaining) / autoDismissSeconds) * 100}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5">
          
          {/* Urgent Label & Notice Content */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            
            {/* Severity Badge with Priority Indicator */}
            <div className="flex items-center gap-2 shrink-0">
              <span className={`w-2 h-2 rounded-full ${severityInfo.dotClass} animate-pulse`} />
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono-code font-bold uppercase border ${severityInfo.badgeClass}`}>
                {severityInfo.label}
              </span>
            </div>

            <span className="text-slate-400 hidden sm:inline">•</span>

            {/* Notice Title Link */}
            <div 
              onClick={() => onOpenNoticeModal(currentNotice)}
              className="cursor-pointer group flex-1 min-w-0"
              title="Cliquez pour lire le bulletin officiel complet"
            >
              <div className="flex items-center gap-2 truncate">
                <p className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#002147] transition truncate">
                  {title}
                </p>
                <span className="text-[11px] text-slate-500 hidden xl:inline truncate font-mono-code">
                  — {summary}
                </span>
              </div>
            </div>

          </div>

          {/* Controls: Auto-Dismissal Timer, Severity Sorting, Carousel, and Admin Settings */}
          <div className="flex items-center gap-2.5 self-end md:self-center shrink-0">
            
            {/* Auto-Dismiss Countdown Timer Badge */}
            <div 
              className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/5 border border-black/10 text-[11px] font-mono-code text-slate-700"
              title={isPaused ? "Défilement automatique en pause (survol de la souris)" : `Défilement dans ${secondsRemaining}s`}
            >
              {isPaused ? (
                <Pause className="w-3 h-3 text-amber-700 animate-pulse" />
              ) : (
                <Clock className="w-3 h-3 text-slate-500" />
              )}
              <span className="font-bold">{isPaused ? 'PAUSE' : `${secondsRemaining}s`}</span>
            </div>

            {/* Severity Sort Toggle Button */}
            <button
              onClick={() => setSortBySeverity(prev => !prev)}
              className={`p-1 px-2 rounded border text-[11px] font-mono-code flex items-center gap-1 transition cursor-pointer ${
                sortBySeverity 
                  ? 'bg-[#002147] text-white border-[#002147]' 
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
              title={sortBySeverity ? "Tri par Sévérité Activé (Critique en priorité)" : "Ordre chronologique"}
            >
              <ArrowUpDown className="w-3 h-3" />
              <span className="hidden sm:inline">{sortBySeverity ? 'Priorité Sévérité' : 'Chronologique'}</span>
            </button>

            {/* Carousel Counter */}
            <div className="flex items-center gap-1 text-[11px] text-slate-700 font-mono-code font-bold">
              <span>{currentIndex + 1}</span>
              <span>/</span>
              <span>{activeNotices.length}</span>
            </div>

            {/* Previous / Next buttons */}
            <div className="flex items-center gap-0.5">
              <button
                onClick={() => handleSlideChange((currentIndex - 1 + activeNotices.length) % activeNotices.length)}
                className="p-1 rounded bg-black/5 hover:bg-black/10 text-slate-800 transition cursor-pointer"
                title="Alerte précédente"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleSlideChange((currentIndex + 1) % activeNotices.length)}
                className="p-1 rounded bg-black/5 hover:bg-black/10 text-slate-800 transition cursor-pointer"
                title="Alerte suivante"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Dismiss notice button */}
            <button
              onClick={(e) => handleDismissCurrent(e, currentNotice.id)}
              className="p-1 rounded bg-black/5 hover:bg-rose-100 hover:text-rose-700 text-slate-600 transition cursor-pointer"
              title="Masquer cette alerte"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Settings Popover Toggle for Timer duration */}
            <div className="relative">
              <button
                onClick={() => setShowSettingsPopover(prev => !prev)}
                className="p-1 rounded bg-black/5 hover:bg-black/10 text-slate-700 transition cursor-pointer"
                title="Paramètres de temporisation d'alerte"
              >
                <Sliders className="w-3.5 h-3.5" />
              </button>

              {showSettingsPopover && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-300 rounded-lg p-3 shadow-xl z-50 text-slate-800 space-y-2 text-xs">
                  <div className="font-bold text-[#002147] border-b border-slate-100 pb-1 flex items-center justify-between">
                    <span>Paramètres d'Alerte</span>
                    <button onClick={() => setShowSettingsPopover(false)} className="text-slate-400 hover:text-slate-800">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <div>
                    <label className="text-[10px] text-slate-500 block mb-1 font-mono-code">Délai Auto-Dismiss :</label>
                    <div className="grid grid-cols-3 gap-1">
                      {[5, 8, 12].map(sec => (
                        <button
                          key={sec}
                          onClick={() => {
                            setAutoDismissSeconds(sec);
                            setSecondsRemaining(sec);
                            setShowSettingsPopover(false);
                          }}
                          className={`py-1 rounded text-center font-mono-code font-bold ${
                            autoDismissSeconds === sec ? 'bg-[#002147] text-white' : 'bg-slate-100 hover:bg-slate-200'
                          }`}
                        >
                          {sec}s
                        </button>
                      ))}
                    </div>
                  </div>

                  {dismissedNoticeIds.length > 0 && (
                    <button
                      onClick={() => {
                        handleRestoreAll();
                        setShowSettingsPopover(false);
                      }}
                      className="w-full py-1 text-center bg-blue-50 text-blue-900 border border-blue-200 rounded font-bold text-[10px] hover:bg-blue-100"
                    >
                      Restaurer {dismissedNoticeIds.length} avis masqué(s)
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* View all notices modal button */}
            <button
              onClick={() => onOpenNoticeModal()}
              className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1 ml-1 cursor-pointer"
            >
              <span>{t.urgentViewAll}</span>
              <ChevronRight className="w-3 h-3" />
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};
