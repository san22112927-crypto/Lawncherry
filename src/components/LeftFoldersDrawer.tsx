import React, { useState } from 'react';
import { FolderPlus, X } from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import { WidgetPlacementArea, WidgetType, WidgetTypeLabel } from '../types/launcher';
import { LeftWingSurface } from './studio/LeftWingSurface';
import { ModularButton, getBodyStyle, getCardStyle, getHeadingStyle, hexToRgba } from './studio/ModularPrimitives';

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

export const LeftFoldersDrawer: React.FC = () => {
  const {
    studioConfig,
    apps,
    foldersDrawerOpen,
    setFoldersDrawerOpen,
    openCustomize,
    addFolder,
    addWidget,
  } = useLauncher();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [manageMode, setManageMode] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedPkgs, setSelectedPkgs] = useState<string[]>(['app.notes', 'app.calendar', 'app.browser']);

  if (!foldersDrawerOpen) return null;

  const accent = studioConfig.button.fillColor;
  const ink = studioConfig.typography.inkColor;
  const muted = studioConfig.typography.mutedColor;

  return (
    <div className="absolute inset-0 z-40 overflow-hidden">
      <LeftWingSurface
        config={studioConfig}
        manageMode={manageMode}
        onToggleManage={() => setManageMode((v) => !v)}
        onOpenAdd={() => setAddModalOpen(true)}
        onOpenCustomize={() => openCustomize(null)}
        onOpenFoldersStudio={() => openCustomize('folders')}
        onOpenWidgetsStudio={() => openCustomize('widgets')}
        onClose={() => setFoldersDrawerOpen(false)}
      />

      {addModalOpen && (
        <div
          className="absolute inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-md overflow-y-auto shadow-2xl"
            style={{
              ...getCardStyle(studioConfig, true),
              backgroundColor: hexToRgba(studioConfig.card.fillColor, 0.98),
              borderRadius: `${Math.min(28, Math.max(8, studioConfig.shape.panelRadiusPx))}px`,
              padding: '20px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 style={getHeadingStyle(studioConfig, 1)}>Add to Left Wing</h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full"
                style={{ backgroundColor: hexToRgba(ink, 0.1), color: ink }}
              >
                <X size={15} />
              </button>
            </div>

            <div
              className="mb-4 border p-3.5"
              style={{
                borderColor: studioConfig.card.borderColor,
                borderRadius: `${Math.min(18, Math.max(4, studioConfig.shape.cardRadiusPx))}px`,
                backgroundColor: hexToRgba(studioConfig.card.elevatedColor, 0.55),
              }}
            >
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold" style={{ color: ink }}>
                <FolderPlus size={14} style={{ color: accent }} />
                New App Cluster
              </div>
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Cluster name (e.g. Weekend)"
                className="w-full rounded-lg border px-3 py-2 text-xs focus:outline-none"
                style={{
                  borderColor: studioConfig.card.borderColor,
                  backgroundColor: hexToRgba(studioConfig.background.baseColor, 0.65),
                  color: ink,
                }}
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
                      className="rounded-md px-2.5 py-1 text-[11px] font-medium transition"
                      style={{
                        backgroundColor: active ? accent : hexToRgba(ink, 0.08),
                        color: active ? studioConfig.button.textColor : ink,
                      }}
                    >
                      {a.label}
                    </button>
                  );
                })}
              </div>
              <ModularButton
                config={studioConfig}
                tone="primary"
                className="mt-3 w-full"
                onClick={() => {
                  addFolder(newFolderName || 'New Cluster', selectedPkgs);
                  setNewFolderName('');
                  setAddModalOpen(false);
                }}
              >
                Create Folder
              </ModularButton>
            </div>

            <div className="mb-2 text-[11px] font-semibold" style={{ color: muted }}>
              Built-in Widgets
            </div>
            <div className="grid grid-cols-2 gap-2">
              {BUILTIN_WIDGET_OPTIONS.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    addWidget(type, WidgetTypeLabel[type], WidgetPlacementArea.WIDGET_CLOSET);
                    setAddModalOpen(false);
                  }}
                  className="border px-3 py-2.5 text-left transition hover:opacity-85 active:scale-95"
                  style={{
                    borderColor: studioConfig.card.borderColor,
                    borderRadius: `${Math.min(14, Math.max(4, studioConfig.shape.controlRadiusPx === 999 ? 12 : studioConfig.shape.controlRadiusPx))}px`,
                    backgroundColor: hexToRgba(studioConfig.card.elevatedColor, 0.55),
                    ...getBodyStyle(studioConfig, false, 12),
                  }}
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
