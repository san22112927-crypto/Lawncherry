import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Download,
  Eye,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import { decodeThemeJson, encodeThemeJson } from '../data/themes';
import {
  AlphabetLayout,
  AlphabetPosition,
  AppIconStyle,
  AppIconStyleLabel,
  AppListOrder,
  BUNDLED_WALLPAPERS,
  ButtonShape,
  CLOCK_STYLES,
  ClockOrientation,
  ClockOrientationMeta,
  FloatingActionLabel,
  FloatingActionType,
  FloatingGestureSlot,
  FloatingGestureSlotLabel,
  LauncherUiSurface,
  LIVE_WALLPAPER_PRESETS,
  ListAlignment,
  MusicPlayerMode,
  NotificationPrivacyDefault,
  ThemeModuleType,
  WallpaperEffect,
  WallpaperSource,
  WelcomeSoundLabel,
  WelcomeSoundStyle,
  WidgetPlacementArea,
  WidgetType,
  WidgetTypeLabel,
} from '../types/launcher';
import { playWelcomeChime } from '../utils/audio';
import { argbToHex, hexToArgb } from '../utils/color';
import { FontCategory, FontCategoryLabel, LAUNCHER_FONTS } from '../utils/fonts';
import { AppIcon } from './DoodleIcon';
import { SecretGesturePad } from './SecretGestureOverlay';

const Row: React.FC<{ label: string; desc?: string; children: React.ReactNode }> = ({ label, desc, children }) => (
  <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
    <div className="min-w-0">
      <div className="text-sm font-medium text-white">{label}</div>
      {desc && <div className="mt-0.5 text-xs text-white/50">{desc}</div>}
    </div>
    <div className="shrink-0">{children}</div>
  </div>
);

const Toggle: React.FC<{ checked: boolean; onChange: (v: boolean) => void; accent: string }> = ({ checked, onChange, accent }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className="relative h-7 w-12 rounded-full transition-colors"
    style={{ backgroundColor: checked ? accent : 'rgba(255,255,255,0.16)' }}
    aria-pressed={checked}
  >
    <span
      className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
        checked ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

export const CustomizeStudios: React.FC = () => {
  const {
    settings,
    updateSettings,
    themes,
    activeTheme,
    apps,
    folders,
    usageMinutes,
    usageRules,
    customizeSection,
    closeCustomize,
    setUiSurface,
    applyTheme,
    applyThemeModule,
    saveCurrentAsTheme,
    importCustomTheme,
    deleteCustomTheme,
    updateApp,
    addFolder,
    deleteFolder,
    addWidget,
    updateUsageRule,
    removeUsageRule,
    startZenMode,
    stopZenMode,
    startGlobalBreak,
    saveSecretGesture,
    clearSecretGesture,
    saveRecoveryPin,
    clearRecoveryPin,
    resetAllData,
    showToast,
  } = useLauncher();

  const isAlt = settings.uiSurface === LauncherUiSurface.ALTERNATIVE_UI;
  const accent = isAlt ? '#C5F135' : argbToHex(settings.clock.accentColorArgb);
  const inkOnAccent = isAlt ? '#101214' : '#FFFFFF';

  const [search, setSearch] = useState('');
  const [fontCat, setFontCat] = useState<FontCategory>(FontCategory.ALL);
  const [clockFamily, setClockFamily] = useState('All');
  const [themeCat, setThemeCat] = useState('All');
  const [newThemeName, setNewThemeName] = useState('');
  const [jsonBox, setJsonBox] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [recordingGesture, setRecordingGesture] = useState(false);
  const [pinDraft, setPinDraft] = useState('');

  const themeCategories = useMemo(
    () => ['All', ...Array.from(new Set(themes.map((t) => t.category)))],
    [themes],
  );
  const clockFamilies = useMemo(
    () => ['All', ...Array.from(new Set(CLOCK_STYLES.map((c) => c.family)))],
    [],
  );

  if (!customizeSection) return null;

  const titles: Record<string, string> = {
    surfaces: 'UI Surfaces',
    themes: 'Theme Studio',
    wallpaper: 'Wallpaper Studio',
    clock: 'Clock Studio',
    typography: 'Typography Studio',
    applist: 'App List & Icons',
    alphabet: 'Alphabet Nav',
    floating: 'Floating + Button',
    folders: 'App Folders',
    widgets: 'Widget Studio',
    music: 'Music Player',
    usage: 'Usage Breaker',
    zen: 'Zen Mode',
    notifications: 'Notifications',
    secret: 'Secret Gesture',
    applock: 'App Lock & PIN',
    hidden: 'Hidden Apps',
    general: 'General & Audio',
  };

  return (
    <div
      className={`flex h-full w-full flex-col overflow-hidden ${
        isAlt ? 'bg-[#121416] text-[#F4F5F2]' : 'bg-[#090A0D] text-[#F5F5F4]'
      }`}
    >
      <div className="mx-auto flex w-full max-w-3xl items-center gap-3 px-5 pb-3 pt-5">
        <button
          type="button"
          onClick={closeCustomize}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-white hover:bg-white/14"
          aria-label="Back to Studio"
        >
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-lg font-bold tracking-tight">{titles[customizeSection] ?? 'Studio'}</h1>
      </div>

      <div className="no-scrollbar mx-auto w-full max-w-3xl flex-1 space-y-4 overflow-y-auto px-5 pb-16 pt-2">
        {/* 1. UI SURFACES */}
        {customizeSection === 'surfaces' && (
          <div className="space-y-3">
            <Row label="Glass UI (Ember Glass)" desc="Frosted dark obsidian panels with ember-orange highlights">
              <button
                type="button"
                onClick={() => setUiSurface(LauncherUiSurface.GLASS_UI)}
                className="rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: !isAlt ? '#FF5A14' : 'rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                }}
              >
                {!isAlt ? 'Active' : 'Use'}
              </button>
            </Row>
            <Row label="Alternative UI (Lc Studio)" desc="High-contrast charcoal surfaces, lime & amber score rings">
              <button
                type="button"
                onClick={() => setUiSurface(LauncherUiSurface.ALTERNATIVE_UI)}
                className="rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: isAlt ? '#C5F135' : 'rgba(255,255,255,0.1)',
                  color: isAlt ? '#101214' : '#FFFFFF',
                }}
              >
                {isAlt ? 'Active' : 'Use'}
              </button>
            </Row>
          </div>
        )}

        {/* 2. THEME STUDIO */}
        {customizeSection === 'themes' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {themeCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setThemeCat(c)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    themeCat === c ? '' : 'bg-white/[0.06] text-white/75'
                  }`}
                  style={themeCat === c ? { backgroundColor: accent, color: inkOnAccent } : undefined}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newThemeName}
                onChange={(e) => setNewThemeName(e.target.value)}
                placeholder="Name your current setup..."
                className="flex-1 rounded-2xl border border-white/14 bg-white/[0.05] px-4 py-2.5 text-xs text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  saveCurrentAsTheme(newThemeName || 'My Theme');
                  setNewThemeName('');
                }}
                className="rounded-full px-4 py-2 text-xs font-semibold"
                style={{ backgroundColor: accent, color: inkOnAccent }}
              >
                Save Theme
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {themes
                .filter((t) => themeCat === 'All' || t.category === themeCat)
                .map((t) => {
                  const active = t.id === settings.activeThemeId;
                  return (
                    <div
                      key={t.id}
                      className={`flex flex-col justify-between rounded-[24px] border p-4 ${
                        active ? 'border-white/40 bg-white/[0.1]' : 'border-white/10 bg-white/[0.04]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: argbToHex(t.accentColorArgb) }} />
                            <span className="text-sm font-bold text-white">{t.name}</span>
                          </div>
                          {!t.isBuiltIn && (
                            <button
                              type="button"
                              onClick={() => deleteCustomTheme(t.id)}
                              className="text-red-400 hover:text-red-300"
                              title="Delete custom theme"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-snug text-white/55">{t.description}</p>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => applyTheme(t)}
                          className="rounded-full px-3 py-1 text-[11px] font-semibold"
                          style={{ backgroundColor: active ? accent : 'rgba(255,255,255,0.12)', color: active ? inkOnAccent : '#FFF' }}
                        >
                          {active ? 'Active' : 'Apply All'}
                        </button>
                        <button
                          type="button"
                          onClick={() => applyThemeModule(t, ThemeModuleType.CLOCK)}
                          className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[10px] text-white/75 hover:bg-white/15"
                        >
                          Clock
                        </button>
                        <button
                          type="button"
                          onClick={() => applyThemeModule(t, ThemeModuleType.FONT)}
                          className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[10px] text-white/75 hover:bg-white/15"
                        >
                          Fonts
                        </button>
                        <button
                          type="button"
                          onClick={() => applyThemeModule(t, ThemeModuleType.WALLPAPER_EFFECTS)}
                          className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[10px] text-white/75 hover:bg-white/15"
                        >
                          Wall
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="rounded-[24px] border border-white/12 bg-white/[0.04] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-white">Theme JSON Import / Export</span>
                <button
                  type="button"
                  onClick={() => {
                    setJsonBox(encodeThemeJson(activeTheme));
                    showToast('Exported active theme JSON');
                  }}
                  className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/85"
                >
                  <Download size={12} />
                  Export
                </button>
              </div>
              <textarea
                rows={4}
                value={jsonBox}
                onChange={(e) => setJsonBox(e.target.value)}
                placeholder="Paste theme JSON here to import..."
                className="w-full rounded-xl border border-white/12 bg-black/35 p-3 font-mono text-[11px] text-white/90 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  const parsed = decodeThemeJson(jsonBox);
                  if (parsed) importCustomTheme(parsed);
                  else showToast('Invalid theme JSON');
                }}
                className="mt-2 flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{ backgroundColor: accent, color: inkOnAccent }}
              >
                <Upload size={12} />
                Import & Apply
              </button>
            </div>
          </div>
        )}

        {/* 3. WALLPAPER STUDIO */}
        {customizeSection === 'wallpaper' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {[
                { id: WallpaperSource.BUNDLED, label: 'Depth Scenes' },
                { id: WallpaperSource.LIVE_CANVAS, label: 'Live Motion' },
                { id: WallpaperSource.CUSTOM_IMAGE, label: 'Custom Photo' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => updateSettings((p) => ({ ...p, wallpaper: { ...p.wallpaper, source: s.id } }))}
                  className="rounded-full px-4 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor: settings.wallpaper.source === s.id ? accent : 'rgba(255,255,255,0.08)',
                    color: settings.wallpaper.source === s.id ? inkOnAccent : '#FFF',
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {settings.wallpaper.source === WallpaperSource.BUNDLED && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {BUNDLED_WALLPAPERS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() =>
                      updateSettings((p) => ({ ...p, wallpaper: { ...p.wallpaper, source: WallpaperSource.BUNDLED, bundledId: w.id } }))
                    }
                    className={`overflow-hidden rounded-2xl border text-left transition ${
                      settings.wallpaper.bundledId === w.id ? 'border-white ring-2 ring-white/30' : 'border-white/10'
                    }`}
                  >
                    <img src={w.url} alt={w.displayName} className="h-28 w-full object-cover" />
                    <div className="bg-black/50 px-3 py-2 text-xs font-medium text-white">{w.displayName}</div>
                  </button>
                ))}
              </div>
            )}

            {settings.wallpaper.source === WallpaperSource.LIVE_CANVAS && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {LIVE_WALLPAPER_PRESETS.map((lp) => (
                  <button
                    key={lp.id}
                    type="button"
                    onClick={() =>
                      updateSettings((p) => ({ ...p, wallpaper: { ...p.wallpaper, source: WallpaperSource.LIVE_CANVAS, livePresetId: lp.id } }))
                    }
                    className={`overflow-hidden rounded-2xl border text-left ${
                      settings.wallpaper.livePresetId === lp.id ? 'border-white ring-2 ring-white/30' : 'border-white/10'
                    }`}
                  >
                    <div
                      className="h-24 w-full"
                      style={{ background: `linear-gradient(135deg, ${lp.primary}, ${lp.secondary}, ${lp.accent}55)` }}
                    />
                    <div className="bg-black/45 px-3 py-2 text-xs font-medium text-white">{lp.displayName}</div>
                  </button>
                ))}
              </div>
            )}

            {settings.wallpaper.source === WallpaperSource.CUSTOM_IMAGE && (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/25 bg-white/[0.04] py-10 text-xs text-white/70 hover:bg-white/[0.08]">
                <Upload size={22} className="mb-2" />
                <span>Choose an image from your device</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      updateSettings((p) => ({
                        ...p,
                        wallpaper: { ...p.wallpaper, source: WallpaperSource.CUSTOM_IMAGE, customUri: String(reader.result) },
                      }));
                      showToast('Custom wallpaper updated');
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </label>
            )}

            <Row label="Ambient Effect">
              <div className="flex flex-wrap justify-end gap-1.5">
                {Object.values(WallpaperEffect).map((ef) => (
                  <button
                    key={ef}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, wallpaper: { ...p.wallpaper, effect: ef } }))}
                    className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: settings.wallpaper.effect === ef ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.wallpaper.effect === ef ? inkOnAccent : '#FFF',
                    }}
                  >
                    {ef}
                  </button>
                ))}
              </div>
            </Row>

            <Row label="Wallpaper Dim" desc={`${Math.round(settings.wallpaper.dimAlpha * 100)}%`}>
              <input
                type="range"
                min={0}
                max={0.8}
                step={0.02}
                value={settings.wallpaper.dimAlpha}
                onChange={(e) => updateSettings((p) => ({ ...p, wallpaper: { ...p.wallpaper, dimAlpha: Number(e.target.value) } }))}
                style={{ accentColor: accent }}
              />
            </Row>
          </div>
        )}

        {/* 4. CLOCK STUDIO */}
        {customizeSection === 'clock' && (
          <div className="space-y-4">
            <Row label="Size" desc={`${Math.round(settings.clock.sizeSp)}px`}>
              <input
                type="range"
                min={20}
                max={78}
                value={settings.clock.sizeSp}
                onChange={(e) => updateSettings((p) => ({ ...p, clock: { ...p.clock, sizeSp: Number(e.target.value) } }))}
                style={{ accentColor: accent }}
              />
            </Row>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Row label="24-Hour Time">
                <Toggle
                  checked={settings.clock.use24Hour}
                  onChange={(v) => updateSettings((p) => ({ ...p, clock: { ...p.clock, use24Hour: v } }))}
                  accent={accent}
                />
              </Row>
              <Row label="Show Date">
                <Toggle
                  checked={settings.clock.showDate}
                  onChange={(v) => updateSettings((p) => ({ ...p, clock: { ...p.clock, showDate: v } }))}
                  accent={accent}
                />
              </Row>
              <Row label="Live Seconds">
                <Toggle
                  checked={settings.clock.animateSeconds}
                  onChange={(v) => updateSettings((p) => ({ ...p, clock: { ...p.clock, animateSeconds: v } }))}
                  accent={accent}
                />
              </Row>
              <Row label="Accent Color">
                <input
                  type="color"
                  value={argbToHex(settings.clock.accentColorArgb)}
                  onChange={(e) => updateSettings((p) => ({ ...p, clock: { ...p.clock, accentColorArgb: hexToArgb(e.target.value) } }))}
                  className="h-8 w-12 cursor-pointer rounded-lg border-0 bg-transparent"
                />
              </Row>
            </div>

            <div>
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">Orientation</div>
              <div className="flex flex-wrap gap-2">
                {Object.values(ClockOrientation).map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, clock: { ...p.clock, orientation: o } }))}
                    className="rounded-full px-3.5 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor: settings.clock.orientation === o ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.clock.orientation === o ? inkOnAccent : '#FFF',
                    }}
                  >
                    {ClockOrientationMeta[o].displayName}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {clockFamilies.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setClockFamily(f)}
                    className="rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: clockFamily === f ? accent : 'rgba(255,255,255,0.07)',
                      color: clockFamily === f ? inkOnAccent : '#FFF',
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CLOCK_STYLES.filter((c) => clockFamily === 'All' || c.family === clockFamily).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, clock: { ...p.clock, style: c.id } }))}
                    className={`rounded-2xl border px-3 py-2.5 text-left transition ${
                      settings.clock.style === c.id ? 'border-white/50 bg-white/14' : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="text-xs font-semibold text-white">{c.displayName}</div>
                    <div className="text-[10px] text-white/45">{c.family}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. TYPOGRAPHY STUDIO */}
        {customizeSection === 'typography' && (
          <div className="space-y-4">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 106 bundled fonts..."
              className="w-full rounded-2xl border border-white/14 bg-white/[0.05] px-4 py-2.5 text-sm text-white focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5">
              {Object.values(FontCategory).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFontCat(cat)}
                  className="rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: fontCat === cat ? accent : 'rgba(255,255,255,0.08)',
                    color: fontCat === cat ? inkOnAccent : '#FFF',
                  }}
                >
                  {FontCategoryLabel[cat]}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {LAUNCHER_FONTS.filter(
                (f) =>
                  (fontCat === FontCategory.ALL || f.category === fontCat) &&
                  f.displayName.toLowerCase().includes(search.toLowerCase()),
              ).map((f) => {
                const isClock = settings.clock.font === f.id;
                const isList = settings.appList.font === f.id;
                return (
                  <div
                    key={f.id}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{f.displayName}</div>
                      <div className="text-[10px] text-white/45">{FontCategoryLabel[f.category]}</div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateSettings((p) => ({ ...p, clock: { ...p.clock, font: f.id } }))}
                        className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
                        style={{ backgroundColor: isClock ? accent : 'rgba(255,255,255,0.1)', color: isClock ? inkOnAccent : '#FFF' }}
                      >
                        Clock
                      </button>
                      <button
                        type="button"
                        onClick={() => updateSettings((p) => ({ ...p, appList: { ...p.appList, font: f.id }, alphabetNav: { ...p.alphabetNav, font: f.id } }))}
                        className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
                        style={{ backgroundColor: isList ? accent : 'rgba(255,255,255,0.1)', color: isList ? inkOnAccent : '#FFF' }}
                      >
                        List
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 6. APP LIST & ICONS */}
        {customizeSection === 'applist' && (
          <div className="space-y-3">
            <Row label="Icon Style">
              <div className="flex flex-wrap justify-end gap-1.5">
                {Object.values(AppIconStyle).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, appList: { ...p.appList, iconStyle: st } }))}
                    className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: settings.appList.iconStyle === st ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.appList.iconStyle === st ? inkOnAccent : '#FFF',
                    }}
                  >
                    {AppIconStyleLabel[st]}
                  </button>
                ))}
              </div>
            </Row>
            <Row label="Columns" desc="Single list or multi-column grid">
              <div className="flex gap-1.5">
                {[1, 2, 3].map((cols) => (
                  <button
                    key={cols}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, appList: { ...p.appList, gridColumns: cols } }))}
                    className="h-8 w-8 rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: settings.appList.gridColumns === cols ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.appList.gridColumns === cols ? inkOnAccent : '#FFF',
                    }}
                  >
                    {cols}
                  </button>
                ))}
              </div>
            </Row>
            <Row label="Sort Order">
              <select
                value={settings.appList.listOrder}
                onChange={(e) => updateSettings((p) => ({ ...p, appList: { ...p.appList, listOrder: e.target.value as AppListOrder } }))}
                className="rounded-xl border border-white/15 bg-black/50 px-3 py-1.5 text-xs text-white"
              >
                <option value={AppListOrder.ALPHABETICAL}>A → Z</option>
                <option value={AppListOrder.REVERSE_ALPHABETICAL}>Z → A</option>
                <option value={AppListOrder.BOTTOM_UP}>Bottom-Up</option>
              </select>
            </Row>
            <Row label="Alignment">
              <div className="flex gap-1.5">
                {Object.values(ListAlignment).map((al) => (
                  <button
                    key={al}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, appList: { ...p.appList, alignment: al } }))}
                    className="rounded-full px-2.5 py-1 text-[11px]"
                    style={{
                      backgroundColor: settings.appList.alignment === al ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.appList.alignment === al ? inkOnAccent : '#FFF',
                    }}
                  >
                    {al}
                  </button>
                ))}
              </div>
            </Row>
            <Row label="Section Headers (A–Z)">
              <Toggle
                checked={settings.appList.showSectionHeaders}
                onChange={(v) => updateSettings((p) => ({ ...p, appList: { ...p.appList, showSectionHeaders: v } }))}
                accent={accent}
              />
            </Row>
          </div>
        )}

        {/* 7. ALPHABET NAV */}
        {customizeSection === 'alphabet' && (
          <div className="space-y-3">
            <Row label="Enable Alphabet Rail">
              <Toggle
                checked={settings.alphabetNav.enabled}
                onChange={(v) => updateSettings((p) => ({ ...p, alphabetNav: { ...p.alphabetNav, enabled: v } }))}
                accent={accent}
              />
            </Row>
            <Row label="Curve Layout">
              <div className="flex gap-1.5">
                {Object.values(AlphabetLayout).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, alphabetNav: { ...p.alphabetNav, layout: l } }))}
                    className="rounded-full px-3 py-1 text-[11px]"
                    style={{
                      backgroundColor: settings.alphabetNav.layout === l ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.alphabetNav.layout === l ? inkOnAccent : '#FFF',
                    }}
                  >
                    {l === AlphabetLayout.STRAIGHT_VERTICAL ? 'Straight' : l === AlphabetLayout.CIRCULAR ? 'Arc' : 'Oval'}
                  </button>
                ))}
              </div>
            </Row>
            <Row label="Screen Edge">
              <div className="flex gap-1.5">
                {Object.values(AlphabetPosition).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, alphabetNav: { ...p.alphabetNav, position: pos } }))}
                    className="rounded-full px-3 py-1 text-[11px]"
                    style={{
                      backgroundColor: settings.alphabetNav.position === pos ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.alphabetNav.position === pos ? inkOnAccent : '#FFF',
                    }}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </Row>
            <Row label="Wave Animation">
              <Toggle
                checked={settings.alphabetNav.animateSelection}
                onChange={(v) => updateSettings((p) => ({ ...p, alphabetNav: { ...p.alphabetNav, animateSelection: v } }))}
                accent={accent}
              />
            </Row>
          </div>
        )}

        {/* 8. FLOATING + BUTTON */}
        {customizeSection === 'floating' && (
          <div className="space-y-3">
            <Row label="Show Floating +">
              <Toggle
                checked={settings.floatingButton.enabled}
                onChange={(v) => updateSettings((p) => ({ ...p, floatingButton: { ...p.floatingButton, enabled: v } }))}
                accent={accent}
              />
            </Row>
            <Row label="Button Shape">
              <div className="flex gap-1.5">
                {Object.values(ButtonShape).map((sh) => (
                  <button
                    key={sh}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, floatingButton: { ...p.floatingButton, shape: sh } }))}
                    className="rounded-full px-2.5 py-1 text-[11px]"
                    style={{
                      backgroundColor: settings.floatingButton.shape === sh ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.floatingButton.shape === sh ? inkOnAccent : '#FFF',
                    }}
                  >
                    {sh}
                  </button>
                ))}
              </div>
            </Row>
            {Object.values(FloatingGestureSlot).map((slot) => (
              <Row key={slot} label={FloatingGestureSlotLabel[slot]}>
                <select
                  value={settings.floatingButton.bindings[slot]?.actionType ?? FloatingActionType.NONE}
                  onChange={(e) =>
                    updateSettings((p) => ({
                      ...p,
                      floatingButton: {
                        ...p.floatingButton,
                        bindings: {
                          ...p.floatingButton.bindings,
                          [slot]: { ...p.floatingButton.bindings[slot], actionType: e.target.value as FloatingActionType },
                        },
                      },
                    }))
                  }
                  className="max-w-[180px] rounded-xl border border-white/15 bg-black/50 px-2.5 py-1.5 text-xs text-white"
                >
                  {Object.values(FloatingActionType).map((act) => (
                    <option key={act} value={act}>
                      {FloatingActionLabel[act]}
                    </option>
                  ))}
                </select>
              </Row>
            ))}
          </div>
        )}

        {/* 9. FOLDERS */}
        {customizeSection === 'folders' && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="New folder name..."
                className="flex-1 rounded-2xl border border-white/14 bg-white/[0.05] px-4 py-2.5 text-xs text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  addFolder(newFolderName || 'Cluster', apps.slice(0, 4).map((a) => a.packageName));
                  setNewFolderName('');
                }}
                className="flex items-center gap-1 rounded-full px-4 text-xs font-semibold"
                style={{ backgroundColor: accent, color: inkOnAccent }}
              >
                <Plus size={14} /> Add
              </button>
            </div>
            {folders.map((f) => (
              <Row key={f.id} label={f.name} desc={`${f.packages.length} apps`}>
                <button
                  type="button"
                  onClick={() => deleteFolder(f.id)}
                  className="rounded-full bg-red-500/15 px-3 py-1 text-xs font-medium text-red-300"
                >
                  Delete
                </button>
              </Row>
            ))}
          </div>
        )}

        {/* 10. WIDGETS */}
        {customizeSection === 'widgets' && (
          <div className="space-y-4">
            <Row label="Card Corner Radius" desc={`${settings.widgetDashboard.cardCornerRadiusDp}px`}>
              <input
                type="range"
                min={8}
                max={34}
                value={settings.widgetDashboard.cardCornerRadiusDp}
                onChange={(e) =>
                  updateSettings((p) => ({ ...p, widgetDashboard: { ...p.widgetDashboard, cardCornerRadiusDp: Number(e.target.value) } }))
                }
                style={{ accentColor: accent }}
              />
            </Row>
            <Row label="Card Borders">
              <Toggle
                checked={settings.widgetDashboard.showCardBorders}
                onChange={(v) => updateSettings((p) => ({ ...p, widgetDashboard: { ...p.widgetDashboard, showCardBorders: v } }))}
                accent={accent}
              />
            </Row>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">Pin Built-in Widget to Home</div>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(WidgetType).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => addWidget(type, WidgetTypeLabel[type], WidgetPlacementArea.HOME_SCREEN)}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2.5 text-left text-xs font-medium text-white hover:bg-white/12"
                >
                  + {WidgetTypeLabel[type]}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 11. MUSIC PLAYER */}
        {customizeSection === 'music' && (
          <div className="space-y-3">
            <Row label="Enable Music Player">
              <Toggle
                checked={settings.musicPlayer.enabled}
                onChange={(v) => updateSettings((p) => ({ ...p, musicPlayer: { ...p.musicPlayer, enabled: v } }))}
                accent={accent}
              />
            </Row>
            <Row label="Always Show When Idle" desc="Keep the player pinned on wallpaper">
              <Toggle
                checked={settings.musicPlayer.alwaysShowWhenIdle}
                onChange={(v) => updateSettings((p) => ({ ...p, musicPlayer: { ...p.musicPlayer, alwaysShowWhenIdle: v } }))}
                accent={accent}
              />
            </Row>
            <Row label="Layout Mode">
              <div className="flex gap-1.5">
                {Object.values(MusicPlayerMode).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => updateSettings((p) => ({ ...p, musicPlayer: { ...p.musicPlayer, mode: m } }))}
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: settings.musicPlayer.mode === m ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.musicPlayer.mode === m ? inkOnAccent : '#FFF',
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </Row>
          </div>
        )}

        {/* 12. USAGE BREAKER */}
        {customizeSection === 'usage' && (
          <div className="space-y-3">
            <Row label="Enable Usage Breaker" desc="Mindful pauses & daily screen limits">
              <Toggle
                checked={settings.usageBreaker.enabled}
                onChange={(v) => updateSettings((p) => ({ ...p, usageBreaker: { ...p.usageBreaker, enabled: v } }))}
                accent={accent}
              />
            </Row>
            <Row label="Pause Countdown" desc={`${settings.usageBreaker.pauseDelaySeconds}s breathing pause`}>
              <input
                type="range"
                min={2}
                max={15}
                value={settings.usageBreaker.pauseDelaySeconds}
                onChange={(e) =>
                  updateSettings((p) => ({ ...p, usageBreaker: { ...p.usageBreaker, pauseDelaySeconds: Number(e.target.value) } }))
                }
                style={{ accentColor: accent }}
              />
            </Row>
            <Row label="Global Mindful Break" desc="Pause distracting launches temporarily">
              <button
                type="button"
                onClick={() => startGlobalBreak(15)}
                className="rounded-full bg-[#F4655D] px-3.5 py-1.5 text-xs font-semibold text-[#101214]"
              >
                Take 15m break
              </button>
            </Row>
            <div className="pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">Per-App Rules</div>
            {apps.slice(0, 8).map((app) => {
              const rule = usageRules.find((r) => r.packageName === app.packageName);
              const used = usageMinutes[app.packageName] ?? 0;
              return (
                <Row key={app.packageName} label={app.label} desc={`${used}m used today`}>
                  {rule ? (
                    <button
                      type="button"
                      onClick={() => removeUsageRule(app.packageName)}
                      className="rounded-full bg-[#F7C52B]/20 px-3 py-1 text-xs font-semibold text-[#F7C52B]"
                    >
                      {rule.dailyLimitMinutes}m cap · Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        updateUsageRule({
                          packageName: app.packageName,
                          dailyLimitMinutes: 30,
                          mindfulPauseEnabled: true,
                          allowPassUntilMillis: 0,
                        })
                      }
                      className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80"
                    >
                      + Add 30m rule
                    </button>
                  )}
                </Row>
              );
            })}
          </div>
        )}

        {/* 13. ZEN MODE */}
        {customizeSection === 'zen' && (
          <div className="space-y-3">
            <Row label="Zen Focus Session" desc={settings.zenMode.active ? 'Currently blocking restricted apps' : 'Ready when you need silence'}>
              <button
                type="button"
                onClick={() => (settings.zenMode.active ? stopZenMode() : startZenMode(settings.zenMode.defaultDurationMinutes))}
                className="rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: settings.zenMode.active ? '#BFE8C4' : accent,
                  color: '#101214',
                }}
              >
                {settings.zenMode.active ? 'End Session' : `Start ${settings.zenMode.defaultDurationMinutes}m`}
              </button>
            </Row>
            <Row label="Default Duration" desc={`${settings.zenMode.defaultDurationMinutes} min`}>
              <input
                type="range"
                min={10}
                max={120}
                step={5}
                value={settings.zenMode.defaultDurationMinutes}
                onChange={(e) =>
                  updateSettings((p) => ({ ...p, zenMode: { ...p.zenMode, defaultDurationMinutes: Number(e.target.value) } }))
                }
                style={{ accentColor: accent }}
              />
            </Row>
          </div>
        )}

        {/* 14. NOTIFICATIONS */}
        {customizeSection === 'notifications' && (
          <div className="space-y-3">
            <Row label="Inline Summaries in App List">
              <Toggle
                checked={settings.notifications.showSummariesInAppList}
                onChange={(v) => updateSettings((p) => ({ ...p, notifications: { ...p.notifications, showSummariesInAppList: v } }))}
                accent={accent}
              />
            </Row>
            <Row label="Inline Quick Reply">
              <Toggle
                checked={settings.notifications.inlineReplyEnabled}
                onChange={(v) => updateSettings((p) => ({ ...p, notifications: { ...p.notifications, inlineReplyEnabled: v } }))}
                accent={accent}
              />
            </Row>
            <Row label="Default Privacy">
              <select
                value={settings.notifications.defaultPrivacy}
                onChange={(e) =>
                  updateSettings((p) => ({ ...p, notifications: { ...p.notifications, defaultPrivacy: e.target.value as NotificationPrivacyDefault } }))
                }
                className="rounded-xl border border-white/15 bg-black/50 px-3 py-1.5 text-xs text-white"
              >
                <option value={NotificationPrivacyDefault.SHOW_PREVIEW}>Show Preview</option>
                <option value={NotificationPrivacyDefault.HIDE_SENSITIVE}>Hide Sensitive</option>
                <option value={NotificationPrivacyDefault.COUNT_ONLY}>Count Only</option>
              </select>
            </Row>
          </div>
        )}

        {/* 15. SECRET GESTURE */}
        {customizeSection === 'secret' && (
          <div className="space-y-3">
            <Row label="Enable Secret Gesture" desc={settings.secretGesture.hasRecordedGesture ? 'Gesture symbol recorded' : 'No symbol recorded yet'}>
              <Toggle
                checked={settings.secretGesture.enabled}
                onChange={(v) => updateSettings((p) => ({ ...p, secretGesture: { ...p.secretGesture, enabled: v } }))}
                accent={accent}
              />
            </Row>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setRecordingGesture(true)}
                className="flex-1 rounded-full py-2.5 text-xs font-semibold"
                style={{ backgroundColor: accent, color: inkOnAccent }}
              >
                Record Gesture Symbol
              </button>
              {settings.secretGesture.hasRecordedGesture && (
                <button
                  type="button"
                  onClick={clearSecretGesture}
                  className="rounded-full bg-red-500/15 px-4 py-2.5 text-xs font-semibold text-red-300"
                >
                  Clear
                </button>
              )}
            </div>
            {recordingGesture && (
              <SecretGesturePad
                title="Record Secret Gesture"
                subtitle="Draw a memorable single-stroke symbol to unlock your vault"
                accentColor={accent}
                onComplete={(pts) => {
                  const ok = saveSecretGesture(pts);
                  setRecordingGesture(false);
                  return ok;
                }}
                onCancel={() => setRecordingGesture(false)}
              />
            )}
          </div>
        )}

        {/* 16. APP LOCK */}
        {customizeSection === 'applock' && (
          <div className="space-y-3">
            <Row label="Enable App Lock" desc={settings.secretGesture.hasRecoveryPin ? 'PIN configured' : 'Set a PIN below'}>
              <Toggle
                checked={settings.appLock.enabled}
                onChange={(v) => updateSettings((p) => ({ ...p, appLock: { ...p.appLock, enabled: v } }))}
                accent={accent}
              />
            </Row>
            <div className="flex gap-2">
              <input
                type="password"
                inputMode="numeric"
                value={pinDraft}
                onChange={(e) => setPinDraft(e.target.value)}
                placeholder="Set 4–6 digit PIN"
                className="flex-1 rounded-2xl border border-white/14 bg-white/[0.05] px-4 py-2.5 text-xs text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (pinDraft.trim().length < 4) {
                    showToast('PIN must be at least 4 digits');
                    return;
                  }
                  saveRecoveryPin(pinDraft.trim());
                  setPinDraft('');
                }}
                className="rounded-full px-4 text-xs font-semibold"
                style={{ backgroundColor: accent, color: inkOnAccent }}
              >
                Save PIN
              </button>
              {settings.secretGesture.hasRecoveryPin && (
                <button
                  type="button"
                  onClick={clearRecoveryPin}
                  className="rounded-full bg-red-500/15 px-3 text-xs text-red-300"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* 17. HIDDEN APPS */}
        {customizeSection === 'hidden' && (
          <div className="space-y-2.5">
            {apps.filter((a) => a.isHidden).length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 py-10 text-center text-xs text-white/50">
                No hidden apps right now.
              </div>
            ) : (
              apps
                .filter((a) => a.isHidden)
                .map((app) => (
                  <Row key={app.packageName} label={app.customLabel || app.label} desc={app.category}>
                    <div className="flex items-center gap-2">
                      <AppIcon app={app} style={settings.appList.iconStyle} size={28} />
                      <button
                        type="button"
                        onClick={() => updateApp(app.packageName, { isHidden: false })}
                        className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs text-white"
                      >
                        <Eye size={12} /> Unhide
                      </button>
                    </div>
                  </Row>
                ))
            )}
          </div>
        )}

        {/* 18. GENERAL & AUDIO */}
        {customizeSection === 'general' && (
          <div className="space-y-3">
            <Row label="Home Status Chips" desc="Show date & battery bar on wallpaper">
              <Toggle
                checked={settings.general.showHomeStatusChips}
                onChange={(v) => updateSettings((p) => ({ ...p, general: { ...p.general, showHomeStatusChips: v } }))}
                accent={accent}
              />
            </Row>
            <Row label="Welcome Sound Chime">
              <div className="flex flex-wrap justify-end gap-1.5">
                {Object.values(WelcomeSoundStyle).map((ws) => (
                  <button
                    key={ws}
                    type="button"
                    onClick={() => {
                      updateSettings((p) => ({ ...p, general: { ...p.general, welcomeSound: ws } }));
                      playWelcomeChime(ws);
                    }}
                    className="flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px]"
                    style={{
                      backgroundColor: settings.general.welcomeSound === ws ? accent : 'rgba(255,255,255,0.08)',
                      color: settings.general.welcomeSound === ws ? inkOnAccent : '#FFF',
                    }}
                  >
                    <Volume2 size={11} />
                    {WelcomeSoundLabel[ws]}
                  </button>
                ))}
              </div>
            </Row>
            <Row label="Reset LAWNCHER" desc="Restore all themes, widgets & rules to defaults">
              <button
                type="button"
                onClick={resetAllData}
                className="flex items-center gap-1.5 rounded-full bg-red-500/15 px-3.5 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-500/25"
              >
                <RotateCcw size={13} />
                Reset
              </button>
            </Row>
          </div>
        )}
      </div>
    </div>
  );
};
