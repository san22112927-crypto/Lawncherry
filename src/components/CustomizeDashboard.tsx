import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Bookmark,
  Check,
  Clock,
  Columns2,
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
  RotateCcw,
  Settings,
  ShieldAlert,
  Shuffle,
  SlidersHorizontal,
  Type,
  Wand2,
} from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import {
  DESIGN_SYSTEMS,
  countMixedModules,
  getDesignSystemById,
} from '../data/designSystems';
import { CustomizeSectionId } from '../types/launcher';
import { StudioCategoryId, StudioConfig } from '../types/studio';
import { DesignGalleryView } from './studio/DesignGalleryView';
import { LeftWingSurface } from './studio/LeftWingSurface';
import {
  ModularButton,
  getBackgroundStyle,
  getBodyStyle,
  getHeadingStyle,
  getMonoStyle,
  hexToRgba,
} from './studio/ModularPrimitives';
import { PresetsManagerView } from './studio/PresetsManagerView';
import { StudioInspector } from './studio/StudioInspector';

type StudioTab = 'designs' | 'mix' | 'presets' | 'launcher';

interface LauncherSectionMeta {
  id: CustomizeSectionId;
  title: string;
  subtitle: string;
  group: 'Look' | 'Navigation' | 'Wellbeing' | 'System';
  icon: React.ComponentType<{ size?: number }>;
}

const LAUNCHER_SECTIONS: LauncherSectionMeta[] = [
  { id: 'surfaces', title: 'UI Surfaces', subtitle: 'Home screen surface mode', group: 'Look', icon: Layers },
  { id: 'themes', title: 'Home Themes', subtitle: 'Classic theme blueprints & JSON', group: 'Look', icon: Palette },
  { id: 'wallpaper', title: 'Wallpaper', subtitle: 'Depth scenes, live motion & FX', group: 'Look', icon: ImageIcon },
  { id: 'clock', title: 'Home Clock', subtitle: '100 styles & 6 orientations', group: 'Look', icon: Clock },
  { id: 'typography', title: 'Typography', subtitle: '106 bundled fonts & sizing', group: 'Look', icon: Type },
  { id: 'music', title: 'Music Player', subtitle: 'Compact / expanded deck', group: 'Look', icon: Disc3 },
  { id: 'applist', title: 'App List & Icons', subtitle: 'Layout, icon packs & order', group: 'Navigation', icon: LayoutGrid },
  { id: 'alphabet', title: 'Alphabet Nav', subtitle: 'Edge curve, wave & side', group: 'Navigation', icon: Wand2 },
  { id: 'floating', title: 'Floating +', subtitle: '8 gestures & quick panel', group: 'Navigation', icon: PlusCircle },
  { id: 'folders', title: 'App Folders', subtitle: 'Closet clusters & grouping', group: 'Navigation', icon: FolderKanban },
  { id: 'widgets', title: 'Widget Studio', subtitle: 'Bento grid & home pins', group: 'Navigation', icon: Grid2x2 },
  { id: 'usage', title: 'Usage Breaker', subtitle: 'Mindful pauses & limits', group: 'Wellbeing', icon: ShieldAlert },
  { id: 'zen', title: 'Zen Mode', subtitle: 'Focus sessions & schedule', group: 'Wellbeing', icon: Moon },
  { id: 'notifications', title: 'Notifications', subtitle: 'Privacy & inline replies', group: 'Wellbeing', icon: Bell },
  { id: 'secret', title: 'Secret Gesture', subtitle: 'Draw-to-unlock vault', group: 'System', icon: Fingerprint },
  { id: 'applock', title: 'App Lock', subtitle: 'Security PIN & timeout', group: 'System', icon: Lock },
  { id: 'hidden', title: 'Hidden Apps', subtitle: 'Manage private vault list', group: 'System', icon: EyeOff },
  { id: 'general', title: 'General & Audio', subtitle: 'Welcome chimes & reset', group: 'System', icon: Settings },
];

export const CustomizeDashboard: React.FC = () => {
  const {
    studioConfig,
    previousStudioConfig,
    savedPresets,
    applyStudioConfig,
    restorePreviousStudioConfig,
    resetStudioConfig,
    saveStudioPreset,
    renameStudioPreset,
    duplicateStudioPreset,
    deleteStudioPreset,
    openCustomize,
    closeCustomize,
    setFoldersDrawerOpen,
    showToast,
  } = useLauncher();

  const [tab, setTab] = useState<StudioTab>('designs');
  const [staged, setStaged] = useState<StudioConfig>(() => structuredClone(studioConfig));
  const [selectedCategory, setSelectedCategory] = useState<StudioCategoryId>('background');
  const [compareMode, setCompareMode] = useState(false);
  const [launcherGroup, setLauncherGroup] = useState<'All' | 'Look' | 'Navigation' | 'Wellbeing' | 'System'>('All');

  const isDirty = useMemo(() => JSON.stringify(staged) !== JSON.stringify(studioConfig), [staged, studioConfig]);
  const mixedCount = useMemo(() => countMixedModules(staged), [staged]);
  const baseSys = getDesignSystemById(staged.baseSystemId);

  const bgStyle = getBackgroundStyle(staged);
  const ink = staged.typography.inkColor;
  const muted = staged.typography.mutedColor;
  const accent = staged.button.fillColor;
  const borderColor = staged.card.borderColor;

  const filteredSections = useMemo(
    () => (launcherGroup === 'All' ? LAUNCHER_SECTIONS : LAUNCHER_SECTIONS.filter((s) => s.group === launcherGroup)),
    [launcherGroup],
  );

  const handleApply = () => {
    applyStudioConfig(staged, `Applied ${baseSys.name}${mixedCount > 0 ? ` (${mixedCount} mixed)` : ''}`);
  };

  const handleCancel = () => {
    setStaged(structuredClone(studioConfig));
    setCompareMode(false);
    showToast('Reverted unsaved changes');
  };

  const handleResetDesign = () => {
    setStaged(structuredClone(getDesignSystemById(staged.baseSystemId).config));
    showToast(`Reset edits to ${baseSys.name}`);
  };

  const handleShuffleMix = () => {
    const pick = () => DESIGN_SYSTEMS[Math.floor(Math.random() * DESIGN_SYSTEMS.length)];
    const base = pick();
    const cBg = pick().config.background;
    const cCard = pick().config.card;
    const cType = pick().config.typography;
    const cBtn = pick().config.button;
    const cNav = pick().config.navigation;
    const cClock = pick().config.clock;
    const cWidget = pick().config.widget;
    const cFx = pick().config.effects;
    const cShape = pick().config.shape;
    setStaged({
      baseSystemId: base.id,
      studioLayout: base.config.studioLayout,
      background: structuredClone(cBg),
      card: structuredClone(cCard),
      typography: {
        ...structuredClone(cType),
        inkColor: cBg.isLight ? '#161616' : '#F5F5F4',
        mutedColor: cBg.isLight ? '#57534E' : '#A1A8B3',
      },
      button: structuredClone(cBtn),
      navigation: {
        ...structuredClone(cNav),
        activeColor: cBtn.fillColor,
        activeInkColor: cBtn.textColor,
      },
      clock: {
        ...structuredClone(cClock),
        color: cBg.isLight ? '#161616' : '#F5F5F4',
        accentColor: cBtn.fillColor,
      },
      widget: structuredClone(cWidget),
      effects: structuredClone(cFx),
      shape: structuredClone(cShape),
    });
    setTab('mix');
    showToast('Mixed a fresh component combo');
  };

  const renderLivePreviewFrame = (heightClass = 'h-[430px] lg:h-[520px]') => (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[11px]" style={{ color: muted }}>
          <span className="font-semibold" style={{ color: ink }}>Live Left Wing Preview</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>{baseSys.name}</span>
          {mixedCount > 0 && (
            <>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span style={{ color: accent }}>{mixedCount} mixed</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCompareMode((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition"
            style={{
              borderColor: compareMode ? accent : borderColor,
              backgroundColor: compareMode ? hexToRgba(accent, 0.16) : 'transparent',
              color: compareMode ? accent : ink,
            }}
          >
            <Columns2 size={12} />
            {compareMode ? 'Exit Compare' : 'Compare'}
          </button>
          <button
            type="button"
            onClick={() => {
              applyStudioConfig(staged, `Applied ${baseSys.name}`);
              closeCustomize();
              setFoldersDrawerOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition hover:opacity-80"
            style={{ borderColor, color: ink }}
          >
            Open Live
          </button>
        </div>
      </div>

      {compareMode ? (
        <div className={`grid grid-cols-1 gap-2 sm:grid-cols-2 ${heightClass}`}>
          <div className="relative flex flex-col overflow-hidden rounded-xl border" style={{ borderColor }}>
            <div
              className="border-b px-2.5 py-1 text-[10px] font-semibold"
              style={{ borderColor, backgroundColor: hexToRgba(studioConfig.card.fillColor, 0.9), color: studioConfig.typography.inkColor }}
            >
              Before · {getDesignSystemById(studioConfig.baseSystemId).name}
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <LeftWingSurface config={studioConfig} previewMode />
            </div>
          </div>
          <div className="relative flex flex-col overflow-hidden rounded-xl border-2" style={{ borderColor: accent }}>
            <div
              className="border-b px-2.5 py-1 text-[10px] font-semibold"
              style={{ borderColor: accent, backgroundColor: accent, color: staged.button.textColor }}
            >
              After · {baseSys.name}
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <LeftWingSurface
                config={staged}
                previewMode
                onHighlightCategory={(cat) => {
                  setSelectedCategory(cat);
                  setTab('mix');
                }}
              />
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`overflow-hidden border shadow-xl ${heightClass}`}
          style={{
            borderColor,
            borderRadius: `${Math.min(28, Math.max(4, staged.shape.panelRadiusPx))}px`,
          }}
        >
          <LeftWingSurface
            config={staged}
            previewMode
            onHighlightCategory={(cat) => {
              setSelectedCategory(cat);
              setTab('mix');
            }}
          />
        </div>
      )}
    </div>
  );

  const tabs: Array<{ id: StudioTab; label: string; icon: React.ComponentType<{ size?: number }> }> = [
    { id: 'designs', label: '20 Designs', icon: Layers },
    { id: 'mix', label: 'Mix & Edit', icon: SlidersHorizontal },
    { id: 'presets', label: `Presets (${savedPresets.length})`, icon: Bookmark },
    { id: 'launcher', label: 'Launcher Settings', icon: Settings },
  ];

  return (
    <div className="flex h-full w-full flex-col overflow-hidden" style={bgStyle}>
      {/* Sticky Top Header Bar */}
      <header
        className="shrink-0 border-b px-4 py-3 sm:px-6"
        style={{
          borderColor,
          backgroundColor: hexToRgba(staged.navigation.bgColor, Math.max(0.86, staged.navigation.bgOpacity)),
        }}
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3">
          {/* Left: Back + Title */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={closeCustomize}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition hover:opacity-80 active:scale-95"
              style={{ borderColor, color: ink }}
              aria-label="Back to Home"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="min-w-0">
              <h1 className="truncate leading-tight" style={getHeadingStyle(staged, 1.12)}>
                LAWNCHER Studio
              </h1>
              <div className="truncate text-[11px]" style={{ color: muted }}>
                {baseSys.name} · {mixedCount > 0 ? `${mixedCount} mixed` : 'Clean preset'}
                {isDirty ? ' · Unsaved changes' : ' · Synced'}
              </div>
            </div>
          </div>

          {/* Center: Single-line Mode Tabs */}
          <nav className="no-scrollbar flex items-center gap-1 overflow-x-auto">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition"
                  style={{
                    backgroundColor: active ? accent : 'transparent',
                    color: active ? staged.button.textColor : ink,
                  }}
                >
                  <Icon size={13} />
                  {t.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Remix & Apply/Cancel Staging Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <ModularButton config={staged} tone="secondary" icon={<Shuffle size={13} />} onClick={handleShuffleMix}>
              Remix
            </ModularButton>
            {isDirty ? (
              <>
                <ModularButton config={staged} tone="secondary" onClick={handleCancel}>
                  Cancel
                </ModularButton>
                <ModularButton config={staged} tone="primary" icon={<Check size={14} />} onClick={handleApply}>
                  Apply
                </ModularButton>
              </>
            ) : (
              <ModularButton
                config={staged}
                tone="secondary"
                icon={<RotateCcw size={13} />}
                onClick={handleResetDesign}
                title="Reset current design"
              >
                Reset
              </ModularButton>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <div className="no-scrollbar flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        <div className="mx-auto w-full max-w-[1440px]">
          {tab === 'designs' && (
            <DesignGalleryView
              stagedConfig={staged}
              activeBaseId={studioConfig.baseSystemId}
              hasPrevious={Boolean(previousStudioConfig)}
              onSelectPreview={(sys) => {
                setStaged(structuredClone(sys.config));
                setTab('mix');
                showToast(`Staged ${sys.name} for editing`);
              }}
              onApplySystem={(sys) => {
                const next = structuredClone(sys.config);
                setStaged(next);
                applyStudioConfig(next, `Applied ${sys.name}`);
              }}
              onRestorePrevious={() => {
                restorePreviousStudioConfig();
                if (previousStudioConfig) setStaged(structuredClone(previousStudioConfig));
              }}
            />
          )}

          {tab === 'mix' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Live Preview Column (sticky on desktop) */}
              <div className="lg:sticky lg:top-0 lg:col-span-5 lg:self-start">
                {renderLivePreviewFrame()}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]" style={{ color: muted }}>
                  <span>Tap any section in the preview to edit that component.</span>
                  <button
                    type="button"
                    onClick={() => {
                      resetStudioConfig();
                      setStaged(structuredClone(DESIGN_SYSTEMS[0].config));
                    }}
                    className="font-medium hover:underline"
                    style={{ color: accent }}
                  >
                    Factory Reset
                  </button>
                </div>
              </div>

              {/* Inspector & Mix-and-Match Controls */}
              <div className="lg:col-span-7">
                <StudioInspector
                  config={staged}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  onChange={setStaged}
                />
              </div>
            </div>
          )}

          {tab === 'presets' && (
            <PresetsManagerView
              stagedConfig={staged}
              presets={savedPresets}
              hasPrevious={Boolean(previousStudioConfig)}
              onSavePreset={(name, desc, cfg) => {
                saveStudioPreset(name, desc, cfg);
              }}
              onLoadPreset={(preset, applyNow) => {
                const next = structuredClone(preset.config);
                setStaged(next);
                if (applyNow) {
                  applyStudioConfig(next, `Loaded preset "${preset.name}"`);
                } else {
                  setTab('mix');
                  showToast(`Editing "${preset.name}"`);
                }
              }}
              onRenamePreset={renameStudioPreset}
              onDuplicatePreset={duplicateStudioPreset}
              onDeletePreset={deleteStudioPreset}
              onRestorePrevious={() => {
                restorePreviousStudioConfig();
                if (previousStudioConfig) setStaged(structuredClone(previousStudioConfig));
              }}
              onImportPreset={(name, desc, cfg) => {
                saveStudioPreset(name, desc, cfg);
                setStaged(structuredClone(cfg));
              }}
            />
          )}

          {tab === 'launcher' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 style={getHeadingStyle(staged, 1.1)}>Protected Launcher Settings</h2>
                  <p style={getBodyStyle(staged, true, 12)}>
                    Access all 18 existing Home, Right Wing, Clock, Wellbeing, and Security studios without leaving LAWNCHER.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', 'Look', 'Navigation', 'Wellbeing', 'System'] as const).map((g) => {
                    const active = launcherGroup === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setLauncherGroup(g)}
                        className="rounded-lg border px-3 py-1.5 text-xs font-semibold transition"
                        style={{
                          borderColor: active ? accent : borderColor,
                          backgroundColor: active ? accent : 'transparent',
                          color: active ? staged.button.textColor : ink,
                        }}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredSections.map((sec) => {
                  const Icon = sec.icon;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => openCustomize(sec.id)}
                      className="flex items-start gap-3.5 border p-4 text-left transition hover:opacity-90 active:scale-[0.99]"
                      style={{
                        borderColor,
                        borderRadius: `${Math.min(20, Math.max(4, staged.shape.cardRadiusPx))}px`,
                        backgroundColor: hexToRgba(staged.card.fillColor, 0.8),
                      }}
                    >
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: hexToRgba(accent, 0.16), color: accent }}
                      >
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-bold" style={getHeadingStyle(staged, 0.92)}>{sec.title}</div>
                        <div className="mt-0.5 text-xs" style={{ color: muted }}>{sec.subtitle}</div>
                        <div className="mt-1 text-[10px]" style={{ ...getMonoStyle(staged, 10), color: muted }}>
                          {sec.group}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Dirty Staging Bar on Mobile */}
      {isDirty && (
        <div
          className="flex shrink-0 items-center justify-between gap-3 border-t px-4 py-3 sm:hidden"
          style={{
            borderColor,
            backgroundColor: hexToRgba(staged.navigation.bgColor, 0.98),
          }}
        >
          <span className="truncate text-xs font-medium" style={{ color: ink }}>
            Unsaved edits · {baseSys.name}
          </span>
          <div className="flex items-center gap-2">
            <ModularButton config={staged} tone="secondary" onClick={handleCancel}>
              Cancel
            </ModularButton>
            <ModularButton config={staged} tone="primary" onClick={handleApply}>
              Apply
            </ModularButton>
          </div>
        </div>
      )}
    </div>
  );
};
