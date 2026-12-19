import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  FolderPlus,
  LayoutGrid,
  Plus,
  Shapes,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import {
  LauncherUiSurface,
  WidgetPlacementArea,
  WidgetShape,
  WidgetType,
  WidgetTypeLabel,
} from '../types/launcher';
import { argbToHex } from '../utils/color';
import { AppIcon } from './DoodleIcon';
import { WidgetCardContent } from './WidgetCardContent';

const BUILTIN_WIDGET_OPTIONS: WidgetType[] = [
  WidgetType.BUILTIN_USAGE_BREAKER,
  WidgetType.BUILTIN_STEP_TIMER,
  WidgetType.BUILTIN_NOTES,
  WidgetType.BUILTIN_QUICK_TOGGLES,
  WidgetType.BUILTIN_SYSTEM_INFO,
  WidgetType.BUILTIN_WEATHER_ATMOS,
  WidgetType.BUILTIN_CALENDAR,
  WidgetType.BUILTIN_CLOCK,
  WidgetType.BUILTIN_MUSIC,
  WidgetType.BUILTIN_QUOTES_MANTRA,
  WidgetType.BUILTIN_APP_FOLDER,
];

function shapeRadius(shape: WidgetShape, fallback: number): string {
  switch (shape) {
    case WidgetShape.PILL:
      return '36px';
    case WidgetShape.SQUIRCLE:
      return '30px';
    case WidgetShape.SQUARE:
      return '6px';
    case WidgetShape.CUT_CORNER:
      return '10px';
    default:
      return `${fallback}px`;
  }
}

export const LeftFoldersDrawer: React.FC = () => {
  const {
    settings,
    apps,
    folders,
    widgets,
    foldersDrawerOpen,
    setFoldersDrawerOpen,
    openCustomize,
    launchApp,
    addFolder,
    deleteFolder,
    moveFolder,
    addWidget,
    deleteWidget,
    moveWidgetOrder,
    copyWidgetToHome,
    cycleWidgetShape,
  } = useLauncher();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [manageMode, setManageMode] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedPkgs, setSelectedPkgs] = useState<string[]>(['app.notes', 'app.calendar', 'app.browser']);

  if (!foldersDrawerOpen) return null;

  const isAlt = settings.uiSurface === LauncherUiSurface.ALTERNATIVE_UI;
  const accent = isAlt ? '#C5F135' : argbToHex(settings.clock.accentColorArgb);
  const sortedFolders = [...folders].sort((a, b) => a.sortOrder - b.sortOrder);
  const closetWidgets = [...widgets]
    .filter((w) => w.placementArea === WidgetPlacementArea.WIDGET_CLOSET || !w.showOnHome)
    .sort((a, b) => a.leftOrder - b.leftOrder);

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col overflow-hidden transition-all"
      style={{
        backgroundColor: isAlt ? 'rgba(18, 20, 22, 0.94)' : 'rgba(10, 11, 14, 0.78)',
        backdropFilter: 'blur(26px)',
      }}
    >
      {/* Header */}
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between px-5 pb-3 pt-5">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-white">Widget Closet & Folders</h2>
          <p className="text-xs text-white/55">Your vertical deck of app clusters & mindful widgets</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            className="flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition active:scale-95"
            style={{ backgroundColor: accent, color: isAlt ? '#101214' : '#FFFFFF' }}
          >
            <Plus size={14} />
            Add
          </button>
          <button
            type="button"
            onClick={() => setManageMode((v) => !v)}
            className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition ${
              manageMode ? 'border-white/35 bg-white/15 text-white' : 'border-white/12 bg-white/[0.06] text-white/80 hover:bg-white/12'
            }`}
          >
            <LayoutGrid size={13} />
            {manageMode ? 'Done' : 'Edit'}
          </button>
          <button
            type="button"
            onClick={() => openCustomize('widgets')}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/80 hover:bg-white/12"
            title="Widget Studio"
          >
            <SlidersHorizontal size={14} />
          </button>
          <button
            type="button"
            onClick={() => setFoldersDrawerOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/80 hover:bg-white/12"
            aria-label="Close Widget Closet"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Scrollable Vertical Feed */}
      <div className="no-scrollbar mx-auto w-full max-w-2xl flex-1 space-y-4 overflow-y-auto px-5 pb-12 pt-2">
        {/* Built-in Widgets */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {closetWidgets.map((w) => (
            <div
              key={w.id}
              className={`relative overflow-hidden border ${
                isAlt ? 'border-white/10 bg-[#1C1F22]' : 'border-white/14 bg-white/[0.06] backdrop-blur-xl'
              } ${w.widgetType === WidgetType.BUILTIN_QUICK_TOGGLES || w.widgetType === WidgetType.BUILTIN_USAGE_BREAKER ? 'sm:col-span-2' : ''}`}
              style={{
                minHeight: w.heightDp,
                borderRadius: shapeRadius(w.widgetShape, settings.widgetDashboard.cardCornerRadiusDp),
              }}
            >
              <WidgetCardContent widget={w} />
              {manageMode && (
                <div className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/75 p-1 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => moveWidgetOrder(w.id, -1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 hover:bg-white/15"
                    title="Move up"
                  >
                    <ArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveWidgetOrder(w.id, 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 hover:bg-white/15"
                    title="Move down"
                  >
                    <ArrowDown size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => copyWidgetToHome(w.id)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#C5F135] hover:bg-white/15"
                    title="Copy to Home"
                  >
                    <Copy size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleWidgetShape(w.id)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 hover:bg-white/15"
                    title="Cycle shape"
                  >
                    <Shapes size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteWidget(w.id)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-red-400 hover:bg-red-500/20"
                    title="Delete widget"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* App Folders / Clusters */}
        <div className="pt-2">
          <div className="mb-2.5 flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
              App Clusters
            </span>
            <button
              type="button"
              onClick={() => openCustomize('folders')}
              className="text-xs font-medium text-white/65 hover:text-white"
            >
              Manage all
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {sortedFolders.map((folder) => {
              const folderApps = folder.packages
                .map((pkg) => apps.find((a) => a.packageName === pkg))
                .filter((a): a is NonNullable<typeof a> => Boolean(a));
              return (
                <div
                  key={folder.id}
                  className={`relative border p-4 ${
                    isAlt ? 'border-white/10 bg-[#1C1F22]' : 'border-white/14 bg-white/[0.06] backdrop-blur-xl'
                  }`}
                  style={{ borderRadius: Math.max(20, settings.widgetDashboard.cardCornerRadiusDp) }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: argbToHex(folder.accentColorArgb) }}
                      />
                      <h3 className="text-sm font-semibold text-white">{folder.name}</h3>
                    </div>
                    {manageMode ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveFolder(folder.id, -1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/80"
                        >
                          <ArrowUp size={11} />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveFolder(folder.id, 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/80"
                        >
                          <ArrowDown size={11} />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteFolder(folder.id)}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] tabular-nums text-white/45">{folderApps.length} apps</span>
                    )}
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {folderApps.map((app) => (
                      <button
                        key={app.packageName}
                        type="button"
                        onClick={() => launchApp(app)}
                        className="flex flex-col items-center gap-1.5 rounded-xl p-1.5 transition hover:bg-white/10 active:scale-95"
                      >
                        <AppIcon app={app} style={settings.appList.iconStyle} size={36} cornerRadius={11} />
                        {folder.showLabels && (
                          <span className="max-w-full truncate text-[10px] text-white/80">
                            {app.customLabel || app.label}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Widget / Folder Modal */}
      {addModalOpen && (
        <div
          className="absolute inset-0 z-50 flex items-end justify-center bg-black/65 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className={`max-h-[85vh] w-full max-w-md overflow-y-auto rounded-[28px] border border-white/15 p-5 shadow-2xl ${
              isAlt ? 'bg-[#1C1F22]' : 'bg-[#14161A]/95 backdrop-blur-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Add to Widget Closet</h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80"
              >
                <X size={15} />
              </button>
            </div>

            <div className="mb-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-white/85">
                <FolderPlus size={14} style={{ color: accent }} />
                New App Cluster
              </div>
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Cluster name (e.g. Weekend)"
                className="w-full rounded-xl border border-white/12 bg-black/30 px-3 py-2 text-xs text-white placeholder-white/35 focus:border-white/30 focus:outline-none"
              />
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {apps.slice(0, 10).map((a) => {
                  const active = selectedPkgs.includes(a.packageName);
                  return (
                    <button
                      key={a.packageName}
                      type="button"
                      onClick={() =>
                        setSelectedPkgs((prev) =>
                          prev.includes(a.packageName)
                            ? prev.filter((p) => p !== a.packageName)
                            : [...prev, a.packageName],
                        )
                      }
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                        active ? 'text-[#101214]' : 'bg-white/10 text-white/75'
                      }`}
                      style={active ? { backgroundColor: accent } : undefined}
                    >
                      {a.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  addFolder(newFolderName || 'New Cluster', selectedPkgs);
                  setNewFolderName('');
                  setAddModalOpen(false);
                }}
                className="mt-3 w-full rounded-full py-2 text-xs font-semibold transition active:scale-[0.98]"
                style={{ backgroundColor: accent, color: isAlt ? '#101214' : '#FFFFFF' }}
              >
                Create Folder
              </button>
            </div>

            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
              Built-in Widgets
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {BUILTIN_WIDGET_OPTIONS.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    addWidget(type, WidgetTypeLabel[type], WidgetPlacementArea.WIDGET_CLOSET);
                    setAddModalOpen(false);
                  }}
                  className="rounded-2xl border border-white/12 bg-white/[0.05] px-3 py-2.5 text-left text-xs font-medium text-white transition hover:bg-white/12 active:scale-95"
                >
                  {WidgetTypeLabel[type]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
