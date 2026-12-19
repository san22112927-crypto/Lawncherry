import React, { useEffect, useState } from 'react';
import {
  Battery,
  Flame,
  Moon,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Volume2,
  Wifi,
} from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import { DAILY_MANTRAS } from '../data/defaultData';
import { LauncherUiSurface, PlacedWidget, WidgetType } from '../types/launcher';
import { playWelcomeChime } from '../utils/audio';
import { argbToHex } from '../utils/color';
import { AppIcon } from './DoodleIcon';
import { MusicPlayerCard } from './MusicPlayerCard';

interface WidgetCardContentProps {
  widget: PlacedWidget;
}

export const WidgetCardContent: React.FC<WidgetCardContentProps> = ({ widget }) => {
  const {
    settings,
    apps,
    folders,
    usageMinutes,
    quickNote,
    setQuickNote,
    media,
    toggleMusic,
    nextTrack,
    prevTrack,
    seekTrack,
    launchApp,
    openCustomize,
    startZenMode,
    stopZenMode,
    timerSecondsLeft,
    timerRunning,
    toggleTimer,
    resetTimer,
    setUiSurface,
  } = useLauncher();

  const isAlt = settings.uiSurface === LauncherUiSurface.ALTERNATIVE_UI;
  const accent = isAlt ? '#C5F135' : argbToHex(settings.clock.accentColorArgb);
  const [batteryPct, setBatteryPct] = useState<number | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const nav = navigator as Navigator & { getBattery?: () => Promise<{ level: number }> };
    if (typeof nav.getBattery === 'function') {
      nav
        .getBattery()
        .then((b) => setBatteryPct(Math.round(b.level * 100)))
        .catch(() => setBatteryPct(null));
    }
  }, []);

  const totalUsed = Object.values(usageMinutes).reduce((sum, n) => sum + n, 0);
  const goal = Math.max(30, settings.usageBreaker.dailyScreenGoalMinutes);
  const calmScore = Math.max(0, Math.min(100, Math.round(100 - Math.max(0, (totalUsed / goal) * 55))));

  switch (widget.widgetType) {
    case WidgetType.BUILTIN_USAGE_BREAKER: {
      // Inspired by Phenomenon Studio Daily Score / Fasting hero card
      const r = 30;
      const circ = 2 * Math.PI * r;
      const dashOffset = circ * (1 - calmScore / 100);
      return (
        <div
          className={`flex h-full flex-col justify-between p-4 ${
            isAlt ? 'bg-[#F7C52B] text-[#101214]' : 'text-white'
          }`}
          style={{ borderRadius: Math.max(16, widget.cornerRadiusDp) }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${isAlt ? 'text-[#101214]/65' : 'text-white/60'}`}>
                Daily Focus Score
              </div>
              <div className="mt-1 text-2xl font-bold leading-none tabular-nums">
                {calmScore}%
              </div>
              <div className={`mt-1.5 text-xs ${isAlt ? 'text-[#101214]/75' : 'text-white/65'}`}>
                {totalUsed}m of {goal}m screen goal
              </div>
            </div>
            <div className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center">
              <svg width="72" height="72" viewBox="0 0 72 72" className="-rotate-90">
                <circle
                  cx="36"
                  cy="36"
                  r={r}
                  fill="none"
                  stroke={isAlt ? 'rgba(16,18,20,0.16)' : 'rgba(255,255,255,0.14)'}
                  strokeWidth="6"
                />
                <circle
                  cx="36"
                  cy="36"
                  r={r}
                  fill="none"
                  stroke={isAlt ? '#101214' : accent}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circ}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <ShieldCheck size={20} className={isAlt ? 'text-[#101214]' : ''} style={!isAlt ? { color: accent } : undefined} />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => (settings.zenMode.active ? stopZenMode() : startZenMode(30))}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition active:scale-95 ${
                isAlt
                  ? 'bg-[#101214] text-[#F4F5F2]'
                  : 'border border-white/15 bg-white/10 text-white hover:bg-white/15'
              }`}
            >
              {settings.zenMode.active ? 'End Zen' : 'Start Zen 30m'}
            </button>
            <button
              type="button"
              onClick={() => openCustomize('usage')}
              className={`text-xs font-semibold underline-offset-4 hover:underline ${
                isAlt ? 'text-[#101214]/80' : 'text-white/75'
              }`}
            >
              Manage rules
            </button>
          </div>
        </div>
      );
    }

    case WidgetType.BUILTIN_STEP_TIMER: {
      const mm = String(Math.floor(timerSecondsLeft / 60)).padStart(2, '0');
      const ss = String(timerSecondsLeft % 60).padStart(2, '0');
      const progress = 1 - timerSecondsLeft / (25 * 60);
      const r = 34;
      const circ = 2 * Math.PI * r;
      return (
        <div className="flex h-full items-center justify-between gap-4 p-4">
          <div className="flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-65">
              <Flame size={13} style={{ color: isAlt ? '#F4655D' : accent }} />
              <span>Focus Block</span>
            </div>
            <div className="mt-1.5 text-3xl font-bold tracking-tight tabular-nums">
              {mm}:{ss}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTimer}
                className="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition active:scale-95"
                style={{
                  backgroundColor: isAlt ? (timerRunning ? '#F4655D' : '#C5F135') : accent,
                  color: isAlt ? '#101214' : '#FFFFFF',
                }}
              >
                {timerRunning ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                type="button"
                onClick={() => resetTimer(25)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20"
                aria-label="Reset timer"
              >
                <RotateCcw size={13} />
              </button>
            </div>
          </div>
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
            <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
              <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="5.5" />
              <circle
                cx="40"
                cy="40"
                r={r}
                fill="none"
                stroke={isAlt ? '#F4655D' : accent}
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - progress)}
              />
            </svg>
            <span className="text-xs font-bold tabular-nums opacity-85">{Math.round(progress * 100)}%</span>
          </div>
        </div>
      );
    }

    case WidgetType.BUILTIN_NOTES:
      return (
        <div className="flex h-full flex-col p-4">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] opacity-65">
            <span>Quick Note</span>
            <span className="tabular-nums opacity-70">{quickNote.length} ch</span>
          </div>
          <textarea
            value={quickNote}
            onChange={(e) => setQuickNote(e.target.value)}
            placeholder="Capture a thought before it drifts..."
            className="w-full flex-1 resize-none bg-transparent text-sm leading-relaxed text-white placeholder-white/35 focus:outline-none"
          />
        </div>
      );

    case WidgetType.BUILTIN_QUICK_TOGGLES:
      return (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-65">Quick Settings</div>
          <div className="mt-2 grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => (settings.zenMode.active ? stopZenMode() : startZenMode(30))}
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 py-2.5 text-[10px] font-medium transition active:scale-95"
              style={{
                backgroundColor: settings.zenMode.active ? (isAlt ? '#BFE8C4' : accent) : 'rgba(255,255,255,0.06)',
                color: settings.zenMode.active ? (isAlt ? '#101214' : '#FFFFFF') : '#F4F5F2',
              }}
            >
              <Moon size={16} />
              <span>Zen</span>
            </button>
            <button
              type="button"
              onClick={() => playWelcomeChime(settings.general.welcomeSound)}
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.06] py-2.5 text-[10px] font-medium text-white transition hover:bg-white/12 active:scale-95"
            >
              <Volume2 size={16} />
              <span>Chime</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setUiSurface(
                  isAlt ? LauncherUiSurface.GLASS_UI : LauncherUiSurface.ALTERNATIVE_UI,
                )
              }
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.06] py-2.5 text-[10px] font-medium text-white transition hover:bg-white/12 active:scale-95"
            >
              <Sparkles size={16} />
              <span>{isAlt ? 'Glass' : 'Lc UI'}</span>
            </button>
            <button
              type="button"
              onClick={() => openCustomize(null)}
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.06] py-2.5 text-[10px] font-medium text-white transition hover:bg-white/12 active:scale-95"
            >
              <Wifi size={16} />
              <span>Studio</span>
            </button>
          </div>
        </div>
      );

    case WidgetType.BUILTIN_SYSTEM_INFO:
      return (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] opacity-65">
            <span>Device Snapshot</span>
            <Battery size={14} style={{ color: accent }} />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            <div className="rounded-2xl bg-white/[0.06] p-2.5">
              <div className="text-[10px] opacity-55">Battery</div>
              <div className="mt-0.5 text-base font-bold tabular-nums">{batteryPct !== null ? `${batteryPct}%` : 'AC'}</div>
            </div>
            <div className="rounded-2xl bg-white/[0.06] p-2.5">
              <div className="text-[10px] opacity-55">Apps</div>
              <div className="mt-0.5 text-base font-bold tabular-nums">{apps.length}</div>
            </div>
            <div className="rounded-2xl bg-white/[0.06] p-2.5">
              <div className="text-[10px] opacity-55">Folders</div>
              <div className="mt-0.5 text-base font-bold tabular-nums">{folders.length}</div>
            </div>
          </div>
        </div>
      );

    case WidgetType.BUILTIN_WEATHER_ATMOS: {
      const hr = now.getHours();
      const phase = hr < 6 ? 'Deep Night' : hr < 11 ? 'Morning Light' : hr < 17 ? 'High Daylight' : hr < 20 ? 'Golden Hour' : 'Evening Dusk';
      const daylightPct = Math.max(0, Math.min(100, ((hr - 6) / 14) * 100));
      return (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-65">Daylight & Phase</div>
              <div className="mt-1 text-lg font-bold">{phase}</div>
            </div>
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ backgroundColor: `${isAlt ? '#F7C52B' : accent}24`, color: isAlt ? '#F7C52B' : accent }}
            >
              {hr >= 6 && hr < 19 ? <Sun size={20} /> : <Moon size={19} />}
            </div>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full rounded-full"
              style={{ width: `${daylightPct}%`, backgroundColor: isAlt ? '#F7C52B' : accent }}
            />
          </div>
        </div>
      );
    }

    case WidgetType.BUILTIN_CALENDAR:
      return (
        <div className="flex h-full items-center justify-between p-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: isAlt ? '#C5F135' : accent }}>
              {now.toLocaleDateString(undefined, { weekday: 'long' })}
            </div>
            <div className="mt-0.5 text-3xl font-bold tabular-nums leading-none">
              {now.getDate()}
            </div>
            <div className="mt-1 text-xs opacity-65">
              {now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
            </div>
          </div>
          <div className="text-right text-xs opacity-70">
            <div className="font-semibold text-white">Focus Review</div>
            <div className="mt-0.5 tabular-nums">3:00 PM</div>
          </div>
        </div>
      );

    case WidgetType.BUILTIN_CLOCK:
      return (
        <div className="flex h-full flex-col justify-center p-4">
          <div className="text-4xl font-bold tabular-nums leading-none">
            {String(now.getHours()).padStart(2, '0')}:{String(now.getMinutes()).padStart(2, '0')}
          </div>
          <div className="mt-1.5 text-xs opacity-65">
            {now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
          </div>
        </div>
      );

    case WidgetType.BUILTIN_MUSIC:
      return (
        <div className="p-2">
          <MusicPlayerCard
            settings={settings.musicPlayer}
            media={media}
            surface={settings.uiSurface}
            inline
            onTogglePlay={toggleMusic}
            onPrev={prevTrack}
            onNext={nextTrack}
            onSeek={seekTrack}
          />
        </div>
      );

    case WidgetType.BUILTIN_QUOTES_MANTRA: {
      const mantra = DAILY_MANTRAS[now.getDate() % DAILY_MANTRAS.length];
      return (
        <div className="flex h-full flex-col justify-center p-4">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: isAlt ? '#BFE8C4' : accent }}>
            Daily Intention
          </div>
          <div className="mt-1.5 text-base font-medium leading-snug text-white/95">
            “{mantra}”
          </div>
        </div>
      );
    }

    case WidgetType.BUILTIN_APP_FOLDER: {
      const folder = folders.find((f) => f.id === widget.linkedFolderId) ?? folders[0];
      const fApps = (folder?.packages ?? [])
        .map((pkg) => apps.find((a) => a.packageName === pkg))
        .filter((a): a is NonNullable<typeof a> => Boolean(a));
      return (
        <div className="flex h-full flex-col p-4">
          <div className="mb-2.5 text-xs font-semibold opacity-80">{folder?.name ?? 'Folder'}</div>
          <div className="grid grid-cols-4 gap-2">
            {fApps.slice(0, 8).map((app) => (
              <button
                key={app.packageName}
                type="button"
                onClick={() => launchApp(app)}
                className="flex flex-col items-center gap-1 rounded-xl p-1 transition hover:bg-white/10 active:scale-95"
              >
                <AppIcon app={app} style={settings.appList.iconStyle} size={32} cornerRadius={10} />
                <span className="max-w-full truncate text-[10px] opacity-80">{app.customLabel || app.label}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    default:
      return <div className="p-4 text-xs opacity-60">{widget.label}</div>;
  }
};
