// Web Audio API Sound Synthesizer & Audio Alert Management System
// Designed for quiet administrative environments with Silent Mode support

import { AudioNotificationSettings } from '../types';

const STORAGE_KEY = 'dgm_audio_notification_settings';

// Default settings: volume at 50%, unmuted, enabled for security & new apps
const defaultSettings: AudioNotificationSettings = {
  isMuted: false,
  volume: 0.6,
  playOnSecurityAlert: true,
  playOnNewApplication: true,
  playOnApproval: true,
};

class SoundManager {
  private audioCtx: AudioContext | null = null;
  private settings: AudioNotificationSettings;
  private listeners: Set<(settings: AudioNotificationSettings) => void> = new Set();

  constructor() {
    this.settings = this.loadSettings();
  }

  private loadSettings(): AudioNotificationSettings {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...defaultSettings, ...JSON.parse(stored) };
      }
    } catch {
      // Fallback
    }
    return defaultSettings;
  }

  private saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
      this.notifyListeners();
    } catch {
      // Ignore
    }
  }

  private notifyListeners() {
    this.listeners.forEach(fn => fn(this.settings));
  }

  public subscribe(callback: (settings: AudioNotificationSettings) => void): () => void {
    this.listeners.add(callback);
    callback(this.settings);
    return () => {
      this.listeners.delete(callback);
    };
  }

  public getSettings(): AudioNotificationSettings {
    return { ...this.settings };
  }

  public updateSettings(partial: Partial<AudioNotificationSettings>) {
    this.settings = { ...this.settings, ...partial };
    this.saveSettings();
  }

  public toggleMute(): boolean {
    this.settings.isMuted = !this.settings.isMuted;
    this.saveSettings();
    return this.settings.isMuted;
  }

  public setVolume(volume: number) {
    this.settings.volume = Math.max(0, Math.min(1, volume));
    this.saveSettings();
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.audioCtx) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
          this.audioCtx = new AudioContextClass();
        }
      }
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      return this.audioCtx;
    } catch {
      return null;
    }
  }

  /**
   * Critical Security Alert Tone
   * Rapid distinct two-tone alert chime (880Hz -> 1174Hz) for emergency or red notices
   */
  public playSecurityAlert() {
    if (this.settings.isMuted || !this.settings.playOnSecurityAlert) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(this.settings.volume * 0.45, now);
      masterGain.connect(ctx.destination);

      // Pulse 1 (880 Hz - A5)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(880, now);
      gain1.gain.setValueAtTime(0, now);
      gain1.gain.linearRampToValueAtTime(1, now + 0.03);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc1.connect(gain1);
      gain1.connect(masterGain);
      osc1.start(now);
      osc1.stop(now + 0.25);

      // Pulse 2 (1174.66 Hz - D6)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(1174.66, now + 0.12);
      gain2.gain.setValueAtTime(0, now + 0.12);
      gain2.gain.linearRampToValueAtTime(1, now + 0.15);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc2.connect(gain2);
      gain2.connect(masterGain);
      osc2.start(now + 0.12);
      osc2.stop(now + 0.5);

      // Subtle lower sub harmonic for authority
      const oscSub = ctx.createOscillator();
      const gainSub = ctx.createGain();
      oscSub.type = 'triangle';
      oscSub.frequency.setValueAtTime(440, now);
      gainSub.gain.setValueAtTime(0.15, now);
      gainSub.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      oscSub.connect(gainSub);
      gainSub.connect(masterGain);
      oscSub.start(now);
      oscSub.stop(now + 0.38);
    } catch {
      // Audio playback failsafe
    }
  }

  /**
   * New Application Pending Chime
   * Soft harmonic ascent (523Hz C5 -> 659Hz E5) designed for high frequency office work
   */
  public playNewApplicationChime() {
    if (this.settings.isMuted || !this.settings.playOnNewApplication) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(this.settings.volume * 0.35, now);
      masterGain.connect(ctx.destination);

      // Note 1 (C5 - 523.25 Hz)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, now);
      gain1.gain.setValueAtTime(0, now);
      gain1.gain.linearRampToValueAtTime(0.8, now + 0.04);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc1.connect(gain1);
      gain1.connect(masterGain);
      osc1.start(now);
      osc1.stop(now + 0.4);

      // Note 2 (G5 - 783.99 Hz)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(783.99, now + 0.1);
      gain2.gain.setValueAtTime(0, now + 0.1);
      gain2.gain.linearRampToValueAtTime(0.9, now + 0.14);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc2.connect(gain2);
      gain2.connect(masterGain);
      osc2.start(now + 0.1);
      osc2.stop(now + 0.6);
    } catch {
      // Ignore
    }
  }

  /**
   * Approval / Stamp Confirmation Chime
   * Harmonious major triad (523Hz -> 659Hz -> 1046Hz) for approved visa or batch stamped dossiers
   */
  public playApprovalSuccess() {
    if (this.settings.isMuted || !this.settings.playOnApproval) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(this.settings.volume * 0.4, now);
      masterGain.connect(ctx.destination);

      const notes = [523.25, 659.25, 1046.50]; // C5, E5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startTime = now + idx * 0.08;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.7, startTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.45);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(startTime);
        osc.stop(startTime + 0.5);
      });
    } catch {
      // Ignore
    }
  }

  /**
   * Soft UI Beep / Tap for controls
   */
  public playSoftClick() {
    if (this.settings.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      gain.gain.setValueAtTime(this.settings.volume * 0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // Ignore
    }
  }
}

export const soundManager = new SoundManager();
