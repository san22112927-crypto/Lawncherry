import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Clock,
  Disc3,
  EyeOff,
  Fingerprint,
  FolderKanban,
  Grid2x2,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Lock,
  Moon,
  Palette,
  PlusCircle,
  Settings,
  ShieldAlert,
  Shuffle,
  Sparkles,
  Type,
  Wand2,
} from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import { CustomizeSectionId, LauncherUiSurface } from '../types/launcher';
import { argbToHex } from '../utils/color';
import { ClockFace } from './ClockFamilies';
import { WallpaperCanvas } from './WallpaperCanvas';

interface StudioSectionMeta {
  id: CustomizeSectionId;
  title: string;
  subtitle: string;
  group: 'Look' | 'Navigation' | 'Wellbeing' | 'System';
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accent: string;
}

const STUDIO_SECTIONS: StudioSectionMeta[] = [
  { id: 'surfaces', title: 'UI Surfaces', subtitle: 'Glass UI vs Alternative UI', group: 'Look', icon: Layers, accent: '#FF5A14' },
  { id: 'themes', title: 'Theme Studio', subtitle: 'Blueprints & JSON import/export', group: 'Look', icon: Palette, accent: '#C5F135' },
  { id: 'wallpaper', title: 'Wallpaper', subtitle: 'Depth scenes, live motion & FX', group: 'Look', icon: ImageIcon, accent: '#38BDF8' },
  { id: 'clock', title: 'Clock Studio', subtitle: '100 styles & 6 orientations', group: 'Look', icon: Clock, accent: '#F7C52B' },
  { id: 'typography', title: 'Typography', subtitle: '106 bundled fonts & sizing', group: 'Look', icon: Type, accent: '#A78BFA' },
  { id: 'applist', title: 'App List & Icons', subtitle: 'Layout, icon packs & order', group: 'Navigation', icon: LayoutGrid, accent: '#34D399' },
  { id: 'alphabet', title: 'Alphabet Nav', subtitle: 'Edge curve, wave & side', group: 'Navigation', icon: Wand2, accent: '#60A5FA' },
  { id: 'floating', title: 'Floating +', subtitle: '8 gestures & quick panel', group: 'Navigation', icon: PlusCircle, accent: '#FF5A14' },
  { id: 'folders', title: 'App Folders', subtitle: 'Closet clusters & grouping', group: 'Navigation', icon: FolderKanban, accent: '#F59E0B' },
  { id: 'widgets', title: 'Widget Studio', subtitle: 'Bento grid & home pins', group: 'Navigation', icon: Grid2x2, accent: '#22D3EE' },
  { id: 'music', title: 'Music Player', subtitle: 'Compact / expanded deck', group: 'Look', icon: Disc3, accent: '#FB7185' },
  { id: 'usage', title: 'Usage Breaker', subtitle: 'Mindful pauses & limits', group: 'Wellbeing', icon: ShieldAlert, accent: '#F4655D' },
  { id: 'zen', title: 'Zen Mode', subtitle: 'Focus sessions & schedule', group: 'Wellbeing', icon: Moon, accent: '#BFE8C4' },
  { id: 'notifications', title: 'Notifications', subtitle: 'Privacy & inline replies', group: 'Wellbeing', icon: Bell, accent: '#F7C52B' },
  { id: 'secret', title: 'Secret Gesture', subtitle: 'Draw-to-unlock vault', group: 'System', icon: Fingerprint, accent: '#C084FC' },
  { id: 'applock', title: 'App Lock', subtitle: 'Security PIN & timeout', group: 'System', icon: Lock, accent: '#FBBF24' },
  { id: 'hidden', title: 'Hidden Apps', subtitle: 'Manage private vault list', group: 'System', icon: EyeOff, accent: '#94A3B8' },
  { id: 'general', title: 'General & Audio', subtitle: 'Welcome chimes & reset', group: 'System', icon: Settings, accent: '#E4E4E7' },
];

export const CustomizeDashboard: React.FC = () => {
  const {
    settings,
    themes,
    activeTheme,
    openCustomize,
    closeCustomize,
    setUiSurface,
    applyTheme,
    remixVibe,
  } = useLauncher();

  const [groupFilter, setGroupFilter] = useState<'All' | 'Look' | 'Navigation' | 'Wellbeing' | 'System'>('All');
  const [previewDrawer, setPreviewDrawer] = useState(false);

  const isAlt = settings.uiSurface === LauncherUiSurface.ALTERNATIVE_UI;
  const accent = isAlt ? '#C5F135' : argbToHex(settings.clock.accentColorArgb);

  const filtered = useMemo(
    () => (groupFilter === 'All' ? STUDIO_SECTIONS : STUDIO_SECTIONS.filter((s) => s.group === groupFilter)),
    [groupFilter],
  );

  return (
    <div
      className={`flex h-full w-full flex-col overflow-hidden ${
        isAlt ? 'bg-[#121416] text-[#F4F5F2]' : 'bg-[#090A0D] text-[#F5F5F4]'
      }`}
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 pb-3 pt-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={closeCustomize}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-white hover:bg-white/14"
            aria-label="Back to Home"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Customize Studio</h1>
            <p className="text-xs opacity-55">
              {activeTheme.name} · {isAlt ? 'Alternative UI' : 'Glass UI'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={remixVibe}
          className="flex h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition active:scale-95"
          style={{ backgroundColor: accent, color: isAlt ? '#101214' : '#FFFFFF' }}
        >
          <Shuffle size={14} />
          Remix Vibe
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="no-scrollbar mx-auto w-full max-w-5xl flex-1 space-y-6 overflow-y-auto px-5 pb-14 pt-2">
        {/* Top Row: Live Mini Stage + Surface Switcher */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Live Mini Stage */}
          <div className="relative h-64 overflow-hidden rounded-[28px] border border-white/14 md:col-span-5">
            <WallpaperCanvas settings={settings.wallpaper} layer="background" />
            <WallpaperCanvas settings={settings.wallpaper} layer="particles" />
            {!previewDrawer ? (
              <button
                type="button"
                onClick={() => openCustomize('clock')}
                className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"
              >
                <div className="scale-[0.72]">
                  <ClockFace clock={settings.clock} now={new Date()} />
                </div>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openCustomize('applist')}
                className="absolute inset-0 flex flex-col justify-center gap-2 bg-black/55 px-6 text-left backdrop-blur-md"
              >
                {['Atlas Maps', 'Browser', 'Calendar', 'Music', 'Notes'].map((n) => (
                  <div key={n} className="flex items-center gap-2.5 text-sm font-medium text-white/90">
                    <span className="h-6 w-6 rounded-lg bg-white/15" />
                    {n}
                  </div>
                ))}
              </button>
            )}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <div className="flex rounded-full border border-white/15 bg-black/55 p-0.5 text-[11px] backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setPreviewDrawer(false)}
                  className={`rounded-full px-3 py-1 font-medium transition ${
                    !previewDrawer ? 'bg-white text-black' : 'text-white/75'
                  }`}
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDrawer(true)}
                  className={`rounded-full px-3 py-1 font-medium transition ${
                    previewDrawer ? 'bg-white text-black' : 'text-white/75'
                  }`}
                >
                  Drawer
                </button>
              </div>
              <button
                type="button"
                onClick={() => openCustomize('wallpaper')}
                className="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium text-white/85 backdrop-blur-md"
              >
                Edit Wall
              </button>
            </div>
          </div>

          {/* Dual Built-in Design System Switcher */}
          <div className="flex flex-col justify-between gap-3 md:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setUiSurface(LauncherUiSurface.GLASS_UI)}
                className={`flex h-full flex-col justify-between rounded-[28px] border p-5 text-left transition active:scale-[0.99] ${
                  !isAlt
                    ? 'border-[#FF5A14] bg-white/[0.08] shadow-[0_0_0_1px_rgba(255,90,20,0.4)]'
                    : 'border-white/12 bg-white/[0.04] hover:bg-white/[0.07]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="h-3 w-3 rounded-full bg-[#FF5A14]" />
                    {!isAlt && <span className="rounded-full bg-[#FF5A14]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#FF8A54]">ACTIVE</span>}
                  </div>
                  <div className="mt-3 text-base font-bold text-white">Glass UI</div>
                  <div className="mt-1 text-xs leading-relaxed text-white/60">
                    Translucent graphite glass cards, crisp hairline borders & ember highlights.
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setUiSurface(LauncherUiSurface.ALTERNATIVE_UI)}
                className={`flex h-full flex-col justify-between rounded-[28px] border p-5 text-left transition active:scale-[0.99] ${
                  isAlt
                    ? 'border-[#C5F135] bg-[#1C1F22] shadow-[0_0_0_1px_rgba(197,241,53,0.45)]'
                    : 'border-white/12 bg-[#1C1F22]/70 hover:bg-[#1C1F22]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      <span className="h-3 w-3 rounded-full bg-[#C5F135]" />
                      <span className="h-3 w-3 rounded-full bg-[#F7C52B]" />
                      <span className="h-3 w-3 rounded-full bg-[#F4655D]" />
                    </div>
                    {isAlt && <span className="rounded-full bg-[#C5F135] px-2.5 py-0.5 text-[10px] font-bold text-[#101214]">ACTIVE</span>}
                  </div>
                  <div className="mt-3 text-base font-bold text-white">Alternative UI</div>
                  <div className="mt-1 text-xs leading-relaxed text-white/60">
                    High-contrast charcoal surfaces, lime & amber score rings, and pill CTAs.
                  </div>
                </div>
              </button>
            </div>

            {/* Horizontal Theme Quick Strip */}
            <div className="rounded-[24px] border border-white/12 bg-white/[0.04] p-3.5">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Featured Themes
                </span>
                <button
                  type="button"
                  onClick={() => openCustomize('themes')}
                  className="text-xs font-semibold hover:underline"
                  style={{ color: accent }}
                >
                  All {themes.length} themes
                </button>
              </div>
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                {themes.slice(0, 10).map((t) => {
                  const selected = t.id === settings.activeThemeId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => applyTheme(t)}
                      className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        selected ? 'border-white/40 bg-white/15 text-white' : 'border-white/10 bg-white/[0.04] text-white/75 hover:bg-white/10'
                      }`}
                    >
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: argbToHex(t.accentColorArgb) }} />
                      <span>{t.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Look', 'Navigation', 'Wellbeing', 'System'] as const).map((g) => {
            const active = groupFilter === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGroupFilter(g)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  active ? 'border-transparent text-[#101214]' : 'border-white/12 bg-white/[0.05] text-white/75 hover:bg-white/10'
                }`}
                style={active ? { backgroundColor: accent } : undefined}
              >
                {g}
              </button>
            );
          })}
        </div>

        {/* 18 Studio Sections Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sec) => {
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => openCustomize(sec.id)}
                className={`group flex items-start gap-3.5 rounded-[24px] border p-4 text-left transition hover:border-white/25 active:scale-[0.99] ${
                  isAlt
                    ? 'border-white/10 bg-[#1C1F22] hover:bg-[#262A2E]'
                    : 'border-white/12 bg-white/[0.05] hover:bg-white/[0.09] backdrop-blur-lg'
                }`}
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-105"
                  style={{ backgroundColor: `${sec.accent}20`, color: sec.accent }}
                >
                  <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-white">{sec.title}</div>
                  <div className="mt-0.5 text-xs leading-snug text-white/55">{sec.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/45">
          <div className="flex items-center gap-2">
            <Sparkles size={13} style={{ color: accent }} />
            <span>LAWNCHER Web Studio · Local-first persistence</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/san22112927-crypto/Lawncherry"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
