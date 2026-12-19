import React, { useEffect, useRef } from 'react';
import {
  BUNDLED_WALLPAPERS,
  LIVE_WALLPAPER_PRESETS,
  WallpaperEffect,
  WallpaperSettings,
  WallpaperSource,
} from '../types/launcher';

interface WallpaperCanvasProps {
  settings: WallpaperSettings;
  layer?: 'background' | 'particles';
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

export const WallpaperCanvas: React.FC<WallpaperCanvasProps> = ({
  settings,
  layer = 'background',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bundled = BUNDLED_WALLPAPERS.find((w) => w.id === settings.bundledId) ?? BUNDLED_WALLPAPERS[0];
  const livePreset = LIVE_WALLPAPER_PRESETS.find((p) => p.id === settings.livePresetId) ?? LIVE_WALLPAPER_PRESETS[0];

  // Animated Live Wallpaper Canvas
  useEffect(() => {
    if (layer !== 'background' || settings.source !== WallpaperSource.LIVE_CANVAS) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      const t = ((now - start) / 1000) * (settings.batterySaverMode ? 0.35 : 1);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      const grad = ctx.createLinearGradient(0, 0, w * 0.6, h);
      grad.addColorStop(0, livePreset.primary);
      grad.addColorStop(0.58, livePreset.secondary);
      grad.addColorStop(1, livePreset.primary);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      const id = livePreset.id;
      if (id === 'live_aurora' || id === 'live_matcha' || id === 'live_nocturne') {
        for (let i = 0; i < 3; i++) {
          const cx = w * (0.25 + 0.25 * i + Math.sin(t * 0.28 + i * 2) * 0.14);
          const cy = h * (0.3 + 0.16 * i + Math.cos(t * 0.22 + i * 1.4) * 0.1);
          const r = Math.max(w, h) * (0.42 + i * 0.08);
          const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
          rg.addColorStop(0, `${livePreset.accent}${i === 0 ? '42' : '24'}`);
          rg.addColorStop(1, 'transparent');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (id === 'live_topo') {
        ctx.strokeStyle = 'rgba(228,228,231,0.085)';
        ctx.lineWidth = 1.2;
        for (let row = 0; row < 18; row++) {
          ctx.beginPath();
          const baseY = (row / 17) * h;
          for (let x = 0; x <= w; x += 18) {
            const y = baseY + Math.sin(x * 0.008 + t * 0.4 + row * 0.65) * 26 + Math.cos(x * 0.004 - row * 0.3) * 14;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (id === 'live_cyber' || id === 'live_synth') {
        const horizon = h * 0.56;
        const sunGrad = ctx.createRadialGradient(w / 2, horizon, 10, w / 2, horizon, w * 0.45);
        sunGrad.addColorStop(0, `${livePreset.accent}66`);
        sunGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = `${livePreset.accent}36`;
        ctx.lineWidth = 1;
        for (let i = -8; i <= 8; i++) {
          ctx.beginPath();
          ctx.moveTo(w / 2 + i * 14, horizon);
          ctx.lineTo(w / 2 + i * w * 0.14, h);
          ctx.stroke();
        }
        const offset = (t * 28) % 36;
        for (let y = 0; y < 14; y++) {
          const prog = ((y * 36 + offset) / (14 * 36)) ** 1.8;
          const py = horizon + prog * (h - horizon);
          ctx.beginPath();
          ctx.moveTo(0, py);
          ctx.lineTo(w, py);
          ctx.stroke();
        }
      } else if (id === 'live_orbit' || id === 'live_eclipse') {
        ctx.strokeStyle = `${livePreset.accent}2c`;
        ctx.lineWidth = 1.4;
        for (let i = 1; i <= 5; i++) {
          const rad = Math.min(w, h) * (0.14 + i * 0.11);
          ctx.beginPath();
          ctx.arc(w * 0.5, h * 0.42, rad, 0, Math.PI * 2);
          ctx.stroke();
          const ang = t * (0.28 / i) + i * 1.1;
          ctx.fillStyle = `${livePreset.accent}99`;
          ctx.beginPath();
          ctx.arc(w * 0.5 + Math.cos(ang) * rad, h * 0.42 + Math.sin(ang) * rad, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        if (id === 'live_eclipse') {
          const eg = ctx.createRadialGradient(w * 0.5, h * 0.42, 48, w * 0.5, h * 0.42, Math.min(w, h) * 0.34);
          eg.addColorStop(0, '#000000');
          eg.addColorStop(0.55, `${livePreset.accent}44`);
          eg.addColorStop(1, 'transparent');
          ctx.fillStyle = eg;
          ctx.beginPath();
          ctx.arc(w * 0.5, h * 0.42, Math.min(w, h) * 0.36, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Swiss Daylight / Washi Sand subtle architectural wash
        for (let i = 0; i < 2; i++) {
          const cx = w * (0.25 + 0.5 * i + Math.sin(t * 0.2 + i) * 0.08);
          const cy = h * (0.28 + 0.44 * i);
          const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.5);
          rg.addColorStop(0, i === 0 ? 'rgba(255,255,255,0.45)' : 'rgba(180,150,120,0.16)');
          rg.addColorStop(1, 'transparent');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(w, h) * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(24,24,27,0.04)';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 64) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
      }
      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [layer, livePreset, settings.batterySaverMode, settings.source]);

  // Particle Effects Overlay Canvas
  useEffect(() => {
    if (layer !== 'particles' || settings.effect === WallpaperEffect.NONE) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.max(12, Math.floor((settings.batterySaverMode ? 24 : 58) * settings.effectIntensity));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * Math.max(300, canvas.clientWidth),
      y: Math.random() * Math.max(500, canvas.clientHeight),
      vx: (Math.random() - 0.5) * 28,
      vy: 24 + Math.random() * 58,
      size: 1.5 + Math.random() * 3.5,
      alpha: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    }));

    let prev = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000) * settings.effectSpeed;
      prev = now;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const vis = settings.effectVisibility;

      for (const p of particles) {
        p.phase += dt * 1.4;
        if (settings.effect === WallpaperEffect.SNOW) {
          p.x += (p.vx * 0.3 + Math.sin(p.phase) * 14) * dt;
          p.y += p.vy * 0.55 * dt;
          if (p.y > h + 10) {
            p.y = -8;
            p.x = Math.random() * w;
          }
          ctx.fillStyle = `rgba(255,255,255,${(p.alpha * vis).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (settings.effect === WallpaperEffect.RAIN) {
          p.x -= 40 * dt;
          p.y += p.vy * 5.2 * dt;
          if (p.y > h + 20 || p.x < -20) {
            p.y = -18;
            p.x = Math.random() * (w + 80);
          }
          ctx.strokeStyle = `rgba(200,225,255,${(p.alpha * vis * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 4, p.y + 18);
          ctx.stroke();
        } else if (settings.effect === WallpaperEffect.BUBBLES) {
          p.x += Math.sin(p.phase) * 18 * dt;
          p.y -= p.vy * 0.45 * dt;
          if (p.y < -20) {
            p.y = h + 16;
            p.x = Math.random() * w;
          }
          ctx.strokeStyle = `rgba(255,255,255,${(p.alpha * vis * 0.48).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.1, 0, Math.PI * 2);
          ctx.stroke();
        } else if (settings.effect === WallpaperEffect.FIREFLIES) {
          p.x += Math.sin(p.phase * 0.8) * 18 * dt;
          p.y += Math.cos(p.phase * 0.6) * 14 * dt;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
          const pulse = 0.4 + 0.6 * Math.abs(Math.sin(p.phase * 1.4));
          const rg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4.2);
          rg.addColorStop(0, `rgba(253,224,71,${(pulse * vis * 0.8).toFixed(3)})`);
          rg.addColorStop(1, 'transparent');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [layer, settings.batterySaverMode, settings.effect, settings.effectIntensity, settings.effectSpeed, settings.effectVisibility]);

  if (layer === 'particles') {
    if (settings.effect === WallpaperEffect.NONE) return null;
    return <canvas ref={canvasRef} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
  }

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {settings.source === WallpaperSource.LIVE_CANVAS ? (
        <canvas ref={canvasRef} className="h-full w-full" />
      ) : (
        <img
          src={settings.source === WallpaperSource.CUSTOM_IMAGE && settings.customUri ? settings.customUri : bundled.url}
          alt={bundled.displayName}
          className="h-full w-full object-cover"
          draggable={false}
        />
      )}
      {settings.dimAlpha > 0 && (
        <div
          className="absolute inset-0 bg-black transition-opacity duration-300"
          style={{ opacity: Math.min(0.85, Math.max(0, settings.dimAlpha)) }}
        />
      )}
    </div>
  );
};
