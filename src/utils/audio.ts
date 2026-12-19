import { WelcomeSoundStyle } from '../types/launcher';

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) {
    sharedCtx = new Ctor();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function playWelcomeChime(style: WelcomeSoundStyle): void {
  if (style === WelcomeSoundStyle.OFF) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.18, now + 0.08);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
  master.connect(ctx.destination);

  if (style === WelcomeSoundStyle.WARM_CHORD) {
    // Warm Fmaj9-inspired ambient pad chord
    const freqs = [174.61, 220.0, 261.63, 329.63, 392.0];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.045);
      g.gain.setValueAtTime(0.22 / freqs.length, now + idx * 0.045);
      osc.connect(g);
      g.connect(master);
      osc.start(now + idx * 0.045);
      osc.stop(now + 2.5);
    });
  } else if (style === WelcomeSoundStyle.CRYSTAL_HARP) {
    // Ascending pentatonic harp arpeggio
    const freqs = [392.0, 440.0, 523.25, 659.25, 783.99, 1046.5];
    freqs.forEach((f, idx) => {
      const start = now + idx * 0.08;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      g.gain.setValueAtTime(0.001, start);
      g.gain.exponentialRampToValueAtTime(0.28, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 1.2);
      osc.connect(g);
      g.connect(master);
      osc.start(start);
      osc.stop(start + 1.25);
    });
  } else if (style === WelcomeSoundStyle.SOFT_BELL) {
    // Gentle resonant bell pair
    const partials = [
      { f: 523.25, g: 0.45, d: 2.0 },
      { f: 1046.5, g: 0.18, d: 1.4 },
      { f: 1567.98, g: 0.09, d: 1.0 },
      { f: 783.99, g: 0.28, d: 1.8, delay: 0.18 },
    ];
    partials.forEach((p) => {
      const start = now + (p.delay ?? 0);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.f, start);
      g.gain.setValueAtTime(0.001, start);
      g.gain.exponentialRampToValueAtTime(p.g, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, start + p.d);
      osc.connect(g);
      g.connect(master);
      osc.start(start);
      osc.stop(start + p.d + 0.05);
    });
  }
}

export function triggerHaptic(enabled: boolean, pattern: number | number[] = 12): void {
  if (!enabled || typeof navigator === 'undefined' || !('vibrate' in navigator)) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // ignored on unsupported devices
  }
}

let ambientNodes: { gain: GainNode; oscs: OscillatorNode[] } | null = null;

export function setAmbientPlayback(playing: boolean, moodHz = 174.61): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (!playing) {
    if (ambientNodes) {
      const now = ctx.currentTime;
      try {
        ambientNodes.gain.gain.cancelScheduledValues(now);
        ambientNodes.gain.gain.setTargetAtTime(0.0001, now, 0.2);
        const oldOscs = ambientNodes.oscs;
        setTimeout(() => {
          oldOscs.forEach((o) => {
            try {
              o.stop();
            } catch {
              // ignore
            }
          });
        }, 650);
      } catch {
        // ignore
      }
      ambientNodes = null;
    }
    return;
  }

  if (ambientNodes) {
    setAmbientPlayback(false);
  }

  const now = ctx.currentTime;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.8);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(640, now);

  gain.connect(filter);
  filter.connect(ctx.destination);

  const ratios = [1, 1.498, 2, 2.5];
  const oscs = ratios.map((r, i) => {
    const osc = ctx.createOscillator();
    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(moodHz * r, now);
    osc.detune.setValueAtTime((i - 1.5) * 4, now);
    osc.connect(gain);
    osc.start(now);
    return osc;
  });

  ambientNodes = { gain, oscs };
}
