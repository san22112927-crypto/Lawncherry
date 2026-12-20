import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  FolderKanban,
  Grid2x2,
  LayoutGrid,
  Moon,
  Pause,
  Play,
  Plus,
  Shapes,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { useLauncher } from '../../context/LauncherContext';
import { getDesignSystemById } from '../../data/designSystems';
import { WidgetPlacementArea, WidgetType } from '../../types/launcher';
import { StudioConfig } from '../../types/studio';
import { argbToHex } from '../../utils/color';
import { AppIcon } from '../DoodleIcon';
import { WidgetCardContent } from '../WidgetCardContent';
import {
  ModularButton,
  ModularClock,
  getBackgroundStyle,
  getBodyStyle,
  getCardStyle,
  getHeadingStyle,
  getMonoStyle,
  hexToRgba,
} from './ModularPrimitives';

export interface LeftWingSurfaceProps {
  config: StudioConfig;
  previewMode?: boolean;
  onClose?: () => void;
  onOpenCustomize?: () => void;
  onOpenAdd?: () => void;
  onOpenFoldersStudio?: () => void;
  onOpenWidgetsStudio?: () => void;
  manageMode?: boolean;
  onToggleManage?: () => void;
  onHighlightCategory?: (cat: 'background' | 'card' | 'typography' | 'button' | 'navigation' | 'clock' | 'widget' | 'shape') => void;
}

type WingSection = 'all' | 'widgets' | 'clusters' | 'focus';

const WING_TABS: Array<{ id: WingSection; label: string; icon: React.ComponentType<{ size?: number }> }> = [
  { id: 'all', label: 'Feed', icon: LayoutGrid },
  { id: 'widgets', label: 'Widgets', icon: Grid2x2 },
  { id: 'clusters', label: 'Folders', icon: FolderKanban },
  { id: 'focus', label: 'Focus', icon: Moon },
];

export const LeftWingSurface: React.FC<LeftWingSurfaceProps> = ({
  config,
  previewMode = false,
  onClose,
  onOpenCustomize,
  onOpenAdd,
  onOpenFoldersStudio,
  onOpenWidgetsStudio,
  manageMode = false,
  onToggleManage,
  onHighlightCategory,
}) => {
  const {
    settings,
    apps,
    folders,
    widgets,
    media,
    quickNote,
    launchApp,
    toggleMusic,
    startZenMode,
    stopZenMode,
    deleteFolder,
    moveFolder,
    deleteWidget,
    moveWidgetOrder,
    copyWidgetToHome,
    cycleWidgetShape,
  } = useLauncher();

  const [activeTab, setActiveTab] = useState<WingSection>('all');
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const ms = config.clock.showSeconds ? 1000 : 15000;
    const id = window.setInterval(() => setNow(new Date()), ms);
    return () => window.clearInterval(id);
  }, [config.clock.showSeconds]);

  const baseSystem = getDesignSystemById(config.baseSystemId);
  const bgStyle = getBackgroundStyle(config);
  const cardStyleBase = getCardStyle(config, false);
  const widgetHeader = config.widget.headerStyle;
  const arrangement = config.widget.arrangement;
  const accent = config.button.fillColor;
  const ink = config.typography.inkColor;
  const muted = config.typography.mutedColor;
  const isLight = config.background.isLight;
  const nav = config.navigation;

  const sortedFolders = [...folders].sort((a, b) => a.sortOrder - b.sortOrder);
  const closetWidgets = [...widgets]
    .filter((w) => w.placementArea === WidgetPlacementArea.WIDGET_CLOSET || !w.showOnHome)
    .sort((a, b) => a.leftOrder - b.leftOrder);

  const visibleWidgets = activeTab === 'clusters' ? [] : previewMode ? closetWidgets.slice(0, 3) : closetWidgets;
  const visibleFolders = activeTab === 'widgets' ? [] : previewMode ? sortedFolders.slice(0, 2) : sortedFolders;

  const maxWClass =
    previewMode
      ? 'max-w-full'
      : config.shape.maxWidth === 'narrow'
        ? 'max-w-md'
        : config.shape.maxWidth === 'wide'
          ? 'max-w-4xl'
          : config.shape.maxWidth === 'full'
            ? 'max-w-6xl'
            : 'max-w-2xl';

  const navClick = (tab: WingSection) => {
    setActiveTab(tab);
    onHighlightCategory?.('navigation');
  };

  const renderNavItems = (vertical = false) => {
    const containerStyle: React.CSSProperties = {
      gap: `${Math.max(2, Math.min(16, nav.itemSpacingPx))}px`,
      backgroundColor:
        nav.layout === 'minimal-text' || nav.layout === 'editorial-index'
          ? 'transparent'
          : hexToRgba(nav.bgColor, nav.bgOpacity),
      borderColor: config.card.borderColor,
    };

    const navRadius =
      nav.layout === 'floating-dock'
        ? '999px'
        : config.shape.controlRadiusPx === 999
          ? '999px'
          : `${Math.min(16, config.shape.controlRadiusPx)}px`;

    return (
      <div
        className={
          vertical
            ? 'flex flex-col items-stretch py-1'
            : nav.layout === 'grid-tiles'
              ? 'grid grid-cols-4 p-1.5'
              : nav.layout === 'floating-dock'
                ? 'inline-flex items-center border px-1.5 py-1 shadow-lg backdrop-blur-md'
                : nav.layout === 'segmented-strip'
                  ? 'flex w-full items-center border p-1'
                  : 'flex items-center overflow-x-auto no-scrollbar'
        }
        style={{
          ...containerStyle,
          borderRadius: vertical || nav.layout === 'minimal-text' || nav.layout === 'editorial-index' ? '0px' : navRadius,
          borderWidth: nav.layout === 'floating-dock' || nav.layout === 'segmented-strip' || nav.layout === 'grid-tiles' ? 1 : 0,
          borderBottomWidth: nav.layout === 'top-tabs' || nav.layout === 'editorial-index' ? 1 : undefined,
          borderBottomStyle: nav.layout === 'top-tabs' || nav.layout === 'editorial-index' ? 'solid' : undefined,
        }}
      >
        {WING_TABS.map((t, idx) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          const showIcon =
            nav.iconStyle === 'visible' || (nav.iconStyle === 'active-only' && active);
          const itemStyle: React.CSSProperties = {
            color: active
              ? nav.indicator === 'pill' || nav.indicator === 'filled-block'
                ? nav.activeInkColor
                : nav.activeColor
              : nav.inactiveColor,
            backgroundColor:
              active && (nav.indicator === 'pill' || nav.indicator === 'filled-block')
                ? nav.activeColor
                : 'transparent',
            borderRadius:
              nav.indicator === 'pill'
                ? '999px'
                : nav.indicator === 'filled-block' || nav.indicator === 'border-box'
                  ? `${Math.min(12, Math.max(2, config.shape.controlRadiusPx))}px`
                  : '4px',
            border:
              active && nav.indicator === 'border-box'
                ? `1.5px solid ${nav.activeColor}`
                : '1.5px solid transparent',
            borderBottom:
              active && nav.indicator === 'underline'
                ? `2px solid ${nav.activeColor}`
                : undefined,
            boxShadow:
              active && nav.indicator === 'side-bar'
                ? `inset 3px 0 0 ${nav.activeColor}`
                : undefined,
            fontSize: `${Math.round((previewMode ? 10 : 12) * nav.fontScale)}px`,
            fontFamily: getBodyStyle(config).fontFamily,
          };

          return (
            <button
              key={t.id}
              type="button"
              onClick={() => navClick(t.id)}
              className={`relative flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-semibold transition active:scale-95 ${
                vertical ? 'justify-start px-3 py-2 text-left' : previewMode ? 'px-2 py-1' : 'min-h-[36px] px-3 py-1.5'
              }`}
              style={itemStyle}
            >
              {nav.layout === 'editorial-index' && (
                <span className="opacity-50" style={getMonoStyle(config, previewMode ? 9 : 10)}>
                  0{idx + 1}.
                </span>
              )}
              {showIcon && <Icon size={previewMode ? 11 : 13} />}
              <span>{t.label}</span>
              {active && nav.indicator === 'dot' && (
                <span
                  className="ml-0.5 h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: nav.activeColor }}
                />
              )}
            </button>
          );
        })}
      </div>
    );
  };

  const renderWidgetFrame = (w: typeof closetWidgets[number]) => {
    const customRadius = config.widget.radiusPx;
    const frameStyle: React.CSSProperties = {
      ...cardStyleBase,
      borderRadius: config.card.layout === 'chamfer' ? 0 : `${customRadius}px`,
      padding: `${Math.round(config.widget.paddingPx * (previewMode ? 0.7 : 1))}px`,
      borderWidth: config.widget.borderWidthPx,
      borderColor: config.card.borderColor,
      borderStyle: config.widget.borderWidthPx > 0 ? 'solid' : 'none',
      backgroundColor: hexToRgba(config.card.fillColor, config.widget.bgOpacity),
    };

    const isSpanWide =
      arrangement === 'bento-grid' &&
      (w.widgetType === WidgetType.BUILTIN_QUICK_TOGGLES || w.widgetType === WidgetType.BUILTIN_USAGE_BREAKER);

    return (
      <div
        key={w.id}
        className={`relative flex flex-col overflow-hidden transition-transform ${
          arrangement === 'console-shelf' ? 'w-[260px] shrink-0 snap-start' : ''
        } ${isSpanWide ? 'sm:col-span-2' : ''}`}
        style={frameStyle}
        onClick={previewMode ? () => onHighlightCategory?.('widget') : undefined}
      >
        {widgetHeader !== 'hidden' && (
          <div
            className={`flex items-center justify-between gap-2 ${
              widgetHeader === 'bar'
                ? 'mb-2.5 border-b pb-2'
                : widgetHeader === 'floating-tag'
                  ? 'mb-2'
                  : 'mb-2'
            }`}
            style={{
              borderColor: config.widget.showDividers ? config.card.borderColor : 'transparent',
            }}
          >
            <div className="min-w-0 flex items-center gap-2">
              <span
                className="truncate font-semibold"
                style={{
                  ...getBodyStyle(config, false, previewMode ? 10 : 12),
                  color: widgetHeader === 'floating-tag' ? accent : ink,
                }}
              >
                {w.label}
              </span>
              {config.widget.showCountBadge && (
                <span style={{ ...getMonoStyle(config, 9), color: muted }}>
                  {w.widgetShape.slice(0, 3)}
                </span>
              )}
            </div>
            {!previewMode && manageMode && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveWidgetOrder(w.id, -1)}
                  className="flex h-7 w-7 items-center justify-center rounded-md hover:opacity-80"
                  style={{ backgroundColor: hexToRgba(ink, 0.1), color: ink }}
                  title="Move up"
                >
                  <ArrowUp size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => moveWidgetOrder(w.id, 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-md hover:opacity-80"
                  style={{ backgroundColor: hexToRgba(ink, 0.1), color: ink }}
                  title="Move down"
                >
                  <ArrowDown size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => copyWidgetToHome(w.id)}
                  className="flex h-7 w-7 items-center justify-center rounded-md hover:opacity-80"
                  style={{ backgroundColor: hexToRgba(accent, 0.2), color: accent }}
                  title="Copy to Home"
                >
                  <Copy size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => cycleWidgetShape(w.id)}
                  className="flex h-7 w-7 items-center justify-center rounded-md hover:opacity-80"
                  style={{ backgroundColor: hexToRgba(ink, 0.1), color: ink }}
                  title="Cycle shape"
                >
                  <Shapes size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => deleteWidget(w.id)}
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-red-500/20 text-red-400"
                  title="Delete widget"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Theme-adapted inner widget content */}
        {previewMode ? (
          <div className="space-y-1">
            {w.widgetType === WidgetType.BUILTIN_NOTES ? (
              <p className="line-clamp-2 text-[10px]" style={{ color: muted }}>
                {quickNote}
              </p>
            ) : (
              <div className="flex items-center justify-between text-[10px]" style={{ color: muted }}>
                <span>{w.orientation === 'HORIZONTAL' ? 'Wide card' : 'Compact card'}</span>
                <span className="tabular-nums font-semibold" style={{ color: accent }}>
                  {w.heightDp}px
                </span>
              </div>
            )}
            <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: hexToRgba(ink, 0.12) }}>
              <div className="h-full rounded-full" style={{ width: '64%', backgroundColor: accent }} />
            </div>
          </div>
        ) : (
          <div
            className="overflow-hidden rounded-xl"
            style={{
              backgroundColor: isLight ? 'rgba(15, 23, 42, 0.88)' : 'transparent',
            }}
          >
            <WidgetCardContent widget={w} />
          </div>
        )}
      </div>
    );
  };

  const renderFolderCard = (folder: typeof sortedFolders[number], idx: number) => {
    const folderApps = folder.packages
      .map((pkg) => apps.find((a) => a.packageName === pkg))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));

    return (
      <div
        key={folder.id}
        className={`relative overflow-hidden ${arrangement === 'console-shelf' ? 'w-[250px] shrink-0 snap-start' : ''}`}
        style={{
          ...cardStyleBase,
          borderRadius: config.card.layout === 'chamfer' ? 0 : `${config.widget.radiusPx}px`,
          padding: `${Math.round(config.widget.paddingPx * (previewMode ? 0.65 : 1))}px`,
          backgroundColor: hexToRgba(config.card.fillColor, config.widget.bgOpacity),
        }}
        onClick={previewMode ? () => onHighlightCategory?.('card') : undefined}
      >
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            {arrangement === 'editorial-index' && (
              <span style={{ ...getMonoStyle(config, previewMode ? 9 : 11), color: accent }}>
                0{idx + 1}
              </span>
            )}
            <h3 className="truncate" style={getHeadingStyle(config, previewMode ? 0.72 : 0.88)}>
              {folder.name}
            </h3>
          </div>
          {!previewMode && manageMode ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => moveFolder(folder.id, -1)}
                className="flex h-7 w-7 items-center justify-center rounded-md"
                style={{ backgroundColor: hexToRgba(ink, 0.1), color: ink }}
              >
                <ArrowUp size={11} />
              </button>
              <button
                type="button"
                onClick={() => moveFolder(folder.id, 1)}
                className="flex h-7 w-7 items-center justify-center rounded-md"
                style={{ backgroundColor: hexToRgba(ink, 0.1), color: ink }}
              >
                <ArrowDown size={11} />
              </button>
              <button
                type="button"
                onClick={() => deleteFolder(folder.id)}
                className="flex h-7 w-7 items-center justify-center rounded-md bg-red-500/20 text-red-400"
              >
                <Trash2 size={11} />
              </button>
            </div>
          ) : (
            <span style={{ ...getMonoStyle(config, previewMode ? 9 : 11), color: muted }}>
              {folderApps.length} apps
            </span>
          )}
        </div>

        <div className={previewMode ? 'grid grid-cols-4 gap-1.5' : 'grid grid-cols-4 gap-2'}>
          {(previewMode ? folderApps.slice(0, 4) : folderApps).map((app) => (
            <button
              key={app.packageName}
              type="button"
              onClick={() => !previewMode && launchApp(app)}
              className="flex flex-col items-center gap-1 rounded-xl p-1 transition hover:opacity-85 active:scale-95"
              style={{
                backgroundColor: arrangement === 'minimal-rows' ? 'transparent' : hexToRgba(argbToHex(folder.accentColorArgb), isLight ? 0.08 : 0.06),
              }}
            >
              <AppIcon
                app={app}
                style={settings.appList.iconStyle}
                size={previewMode ? 22 : 34}
                cornerRadius={previewMode ? 6 : 10}
              />
              {folder.showLabels && (
                <span
                  className="max-w-full truncate"
                  style={{
                    ...getBodyStyle(config, true, previewMode ? 8 : 10),
                    color: ink,
                  }}
                >
                  {app.customLabel || app.label}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderFocusPanel = () => (
    <div
      className="space-y-3"
      style={{
        ...cardStyleBase,
        borderRadius: config.card.layout === 'chamfer' ? 0 : `${config.widget.radiusPx}px`,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <div style={getHeadingStyle(config, previewMode ? 0.72 : 0.9)}>Now Playing & Focus</div>
          <div style={getBodyStyle(config, true, previewMode ? 9 : 11)}>
            {media.title} · {media.artist}
          </div>
        </div>
        <ModularButton
          config={config}
          tone="primary"
          icon={media.isPlaying ? <Pause size={13} /> : <Play size={13} />}
          onClick={() => !previewMode && toggleMusic()}
        >
          {media.isPlaying ? 'Pause' : 'Play'}
        </ModularButton>
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
        style={{ borderColor: config.card.borderColor }}
      >
        <div style={getBodyStyle(config, true, previewMode ? 9 : 12)}>
          Zen Mode: {settings.zenMode.active ? 'Active' : 'Standby'}
        </div>
        <ModularButton
          config={config}
          tone="secondary"
          icon={<Moon size={12} />}
          onClick={() => !previewMode && (settings.zenMode.active ? stopZenMode() : startZenMode(25))}
        >
          {settings.zenMode.active ? 'End Zen' : 'Start 25m'}
        </ModularButton>
      </div>
    </div>
  );

  const gridClass =
    arrangement === 'bento-grid' || arrangement === 'dense-dashboard'
      ? previewMode
        ? 'grid grid-cols-2'
        : 'grid grid-cols-1 sm:grid-cols-2'
      : arrangement === 'console-shelf'
        ? 'flex overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2'
        : 'flex flex-col';

  const gapStyle: React.CSSProperties = {
    gap: `${Math.round(config.widget.gapPx * (previewMode ? 0.65 : 1))}px`,
  };

  const isRail = arrangement === 'rail-split' || nav.layout === 'rail-left';

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={bgStyle}
      onClick={previewMode ? undefined : undefined}
    >
      {/* Header */}
      <div
        className={`mx-auto flex w-full items-center justify-between gap-3 ${maxWClass}`}
        style={{
          paddingLeft: `${previewMode ? 12 : config.shape.outerPaddingPx}px`,
          paddingRight: `${previewMode ? 12 : config.shape.outerPaddingPx}px`,
          paddingTop: `${previewMode ? 10 : Math.max(14, config.shape.outerPaddingPx - 2)}px`,
          paddingBottom: `${previewMode ? 8 : 10}px`,
        }}
      >
        <div className="min-w-0">
          <div style={getHeadingStyle(config, previewMode ? 0.85 : 1.15)}>
            Widgets & Folders
          </div>
          <div className="truncate" style={getBodyStyle(config, true, previewMode ? 9 : 11)}>
            {baseSystem.name} · {arrangement.replace('-', ' ')}
          </div>
        </div>

        {!previewMode && (
          <div className="flex shrink-0 items-center gap-2">
            {onOpenAdd && (
              <ModularButton config={config} tone="primary" icon={<Plus size={14} />} onClick={onOpenAdd}>
                Add
              </ModularButton>
            )}
            {onToggleManage && (
              <ModularButton config={config} tone="secondary" onClick={onToggleManage}>
                {manageMode ? 'Done' : 'Edit'}
              </ModularButton>
            )}
            {onOpenCustomize && (
              <ModularButton
                config={config}
                tone="secondary"
                icon={<SlidersHorizontal size={14} />}
                onClick={onOpenCustomize}
                title="Open Customization Studio"
              >
                Studio
              </ModularButton>
            )}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border transition hover:opacity-85 active:scale-95"
                style={{
                  borderColor: config.card.borderColor,
                  backgroundColor: hexToRgba(config.card.elevatedColor, 0.7),
                  color: ink,
                }}
                aria-label="Close Left Wing"
              >
                <X size={16} />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Top Navigation (when not bottom-bar or left rail) */}
      {!isRail && nav.layout !== 'bottom-bar' && nav.layout !== 'floating-dock' && (
        <div
          className={`mx-auto w-full ${maxWClass}`}
          style={{
            paddingLeft: `${previewMode ? 12 : config.shape.outerPaddingPx}px`,
            paddingRight: `${previewMode ? 12 : config.shape.outerPaddingPx}px`,
            paddingBottom: `${previewMode ? 6 : 10}px`,
          }}
        >
          {renderNavItems(false)}
        </div>
      )}

      {/* Main Content Area (supports Left Rail Split OR Full Stream) */}
      <div
        className={`no-scrollbar mx-auto flex w-full flex-1 overflow-y-auto ${maxWClass} ${isRail ? 'flex-row gap-3' : 'flex-col'}`}
        style={{
          paddingLeft: `${previewMode ? 12 : config.shape.outerPaddingPx}px`,
          paddingRight: `${previewMode ? 12 : config.shape.outerPaddingPx}px`,
          paddingBottom: `${previewMode ? 16 : nav.layout === 'bottom-bar' || nav.layout === 'floating-dock' ? 76 : 24}px`,
        }}
      >
        {isRail && (
          <aside
            className={`shrink-0 border-r pr-2 ${previewMode ? 'w-20' : 'w-32 sm:w-36'}`}
            style={{ borderColor: config.card.borderColor }}
          >
            {renderNavItems(true)}
          </aside>
        )}

        <div className="min-w-0 flex-1 space-y-4">
          {/* Modular Clock Region */}
          <div onClick={previewMode ? () => onHighlightCategory?.('clock') : undefined}>
            <ModularClock config={config} now={now} compact={previewMode} />
          </div>

          {activeTab === 'focus' ? (
            renderFocusPanel()
          ) : (
            <>
              {/* Widgets Section */}
              {visibleWidgets.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between px-0.5">
                    <span style={{ ...getMonoStyle(config, previewMode ? 9 : 10), color: muted }}>
                      {arrangement === 'console-shelf' ? 'Pinned Shelf' : 'Widgets'}
                    </span>
                    {!previewMode && onOpenWidgetsStudio && (
                      <button
                        type="button"
                        onClick={onOpenWidgetsStudio}
                        className="text-[11px] font-medium hover:underline"
                        style={{ color: accent }}
                      >
                        Manage
                      </button>
                    )}
                  </div>
                  <div className={gridClass} style={gapStyle}>
                    {visibleWidgets.map((w) => renderWidgetFrame(w))}
                  </div>
                </div>
              )}

              {/* App Folders / Clusters Section */}
              {visibleFolders.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between px-0.5">
                    <span style={{ ...getMonoStyle(config, previewMode ? 9 : 10), color: muted }}>
                      App Clusters
                    </span>
                    {!previewMode && onOpenFoldersStudio && (
                      <button
                        type="button"
                        onClick={onOpenFoldersStudio}
                        className="text-[11px] font-medium hover:underline"
                        style={{ color: accent }}
                      >
                        Manage
                      </button>
                    )}
                  </div>
                  <div className={gridClass} style={gapStyle}>
                    {visibleFolders.map((f, idx) => renderFolderCard(f, idx))}
                  </div>
                </div>
              )}

              {activeTab === 'all' && !previewMode && renderFocusPanel()}
            </>
          )}
        </div>
      </div>

      {/* Bottom Bar or Floating Dock Navigation */}
      {(nav.layout === 'bottom-bar' || nav.layout === 'floating-dock') && (
        <div
          className={`pointer-events-none absolute bottom-3 left-0 right-0 flex justify-center px-3`}
        >
          <div className="pointer-events-auto">{renderNavItems(false)}</div>
        </div>
      )}
    </div>
  );
};
