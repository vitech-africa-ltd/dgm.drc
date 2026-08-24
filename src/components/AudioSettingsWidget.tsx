import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Volume1, 
  Bell, 
  BellOff, 
  Sliders, 
  ShieldAlert, 
  FileText, 
  CheckCircle2, 
  Play, 
  X,
  Sparkles
} from 'lucide-react';
import { AudioNotificationSettings } from '../types';
import { soundManager } from '../utils/audioAlerts';

interface AudioSettingsWidgetProps {
  compact?: boolean;
  className?: string;
}

export const AudioSettingsWidget: React.FC<AudioSettingsWidgetProps> = ({
  compact = false,
  className = ''
}) => {
  const [settings, setSettings] = useState<AudioNotificationSettings>(soundManager.getSettings());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = soundManager.subscribe(newSettings => {
      setSettings(newSettings);
    });
    return unsubscribe;
  }, []);

  const handleToggleMute = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundManager.toggleMute();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    soundManager.setVolume(val);
  };

  const getVolumeIcon = () => {
    if (settings.isMuted || settings.volume === 0) {
      return <VolumeX className="w-4 h-4 text-rose-400" />;
    }
    if (settings.volume < 0.5) {
      return <Volume1 className="w-4 h-4 text-[#D4AF37]" />;
    }
    return <Volume2 className="w-4 h-4 text-emerald-400" />;
  };

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition cursor-pointer text-xs font-mono-code font-bold ${
          settings.isMuted
            ? 'bg-rose-950/80 border-rose-700/80 text-rose-300 hover:bg-rose-900'
            : 'bg-[#001733] border-blue-800/80 text-slate-200 hover:bg-blue-900/60'
        }`}
        title={settings.isMuted ? 'Mode Silencieux Administratif Activé (Cliquer pour régler)' : 'Alertes Sonores Actives (Cliquer pour régler)'}
      >
        {getVolumeIcon()}
        {!compact && (
          <span className="hidden sm:inline">
            {settings.isMuted ? 'Mode Silencieux' : `Audio ${(settings.volume * 100).toFixed(0)}%`}
          </span>
        )}
        {settings.isMuted && (
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
        )}
      </button>

      {/* Popover Settings Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white border-2 border-[#D4AF37]/50 rounded-xl shadow-2xl z-50 p-4 text-slate-800 text-xs font-mono-code animate-fadeIn space-y-3.5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#002147]" />
              <span className="font-extrabold text-[#002147] text-sm">Système d'Alertes Audio</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Silent Mode Toggle */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-slate-900 block flex items-center gap-1.5">
                {settings.isMuted ? <BellOff className="w-3.5 h-3.5 text-rose-600" /> : <Bell className="w-3.5 h-3.5 text-emerald-600" />}
                <span>Mode Silencieux Administratif</span>
              </span>
              <span className="text-[10px] text-slate-500 block font-normal">
                Désactive tous les bips et signaux sonores
              </span>
            </div>

            <button
              onClick={() => handleToggleMute()}
              className={`px-3 py-1.5 rounded-md font-bold text-xs transition cursor-pointer flex items-center gap-1 ${
                settings.isMuted
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-emerald-600 text-white shadow-xs'
              }`}
            >
              {settings.isMuted ? 'SILENCE' : 'ACTIF'}
            </button>
          </div>

          {/* Volume Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-600 font-bold">Niveau du Volume :</span>
              <span className="font-bold text-[#002147]">{(settings.volume * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              disabled={settings.isMuted}
              value={settings.volume}
              onChange={handleVolumeChange}
              className="w-full accent-[#002147] cursor-pointer disabled:opacity-40"
            />
          </div>

          {/* Event Toggles */}
          <div className="space-y-2 pt-1 border-t border-slate-100">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Déclencheurs d'Alerte :</div>
            
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-50">
              <span className="text-[11px] flex items-center gap-1.5 text-slate-700">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                <span>Alertes de Sécurité / Interpol</span>
              </span>
              <input
                type="checkbox"
                checked={settings.playOnSecurityAlert}
                onChange={(e) => soundManager.updateSettings({ playOnSecurityAlert: e.target.checked })}
                className="rounded text-[#002147] accent-[#002147]"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-50">
              <span className="text-[11px] flex items-center gap-1.5 text-slate-700">
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>Nouveaux Dossiers E-Visa Soumis</span>
              </span>
              <input
                type="checkbox"
                checked={settings.playOnNewApplication}
                onChange={(e) => soundManager.updateSettings({ playOnNewApplication: e.target.checked })}
                className="rounded text-[#002147] accent-[#002147]"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-50">
              <span className="text-[11px] flex items-center gap-1.5 text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Validation & Sceau Numérique</span>
              </span>
              <input
                type="checkbox"
                checked={settings.playOnApproval}
                onChange={(e) => soundManager.updateSettings({ playOnApproval: e.target.checked })}
                className="rounded text-[#002147] accent-[#002147]"
              />
            </label>
          </div>

          {/* Sound Testing Buttons */}
          <div className="pt-2 border-t border-slate-100 space-y-1.5">
            <span className="text-[10px] text-slate-500 block font-bold uppercase">Tester les carillons sonores :</span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => soundManager.playSecurityAlert()}
                className="py-1 px-1.5 rounded bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                title="Son Alerte Critique"
              >
                <Play className="w-2.5 h-2.5" />
                <span>Alerte</span>
              </button>

              <button
                onClick={() => soundManager.playNewApplicationChime()}
                className="py-1 px-1.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                title="Son Nouveau Dossier"
              >
                <Play className="w-2.5 h-2.5" />
                <span>Dossier</span>
              </button>

              <button
                onClick={() => soundManager.playApprovalSuccess()}
                className="py-1 px-1.5 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                title="Son Approbation"
              >
                <Play className="w-2.5 h-2.5" />
                <span>Sceau</span>
              </button>
            </div>
          </div>

          <div className="text-[9px] text-slate-400 text-center pt-1 border-t border-slate-100">
            Synthétiseur Harmonique Web Audio • Conforme Normes Bureau DGM
          </div>
        </div>
      )}
    </div>
  );
};
