import React, { useState } from 'react';
import { Check, Copy, Download, Edit3, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { countMixedModules, getDesignSystemById, sanitizeStudioConfig } from '../../data/designSystems';
import { SavedStudioPreset, StudioConfig } from '../../types/studio';
import { LeftWingSurface } from './LeftWingSurface';
import { ModularButton, getBodyStyle, getHeadingStyle, getMonoStyle, hexToRgba } from './ModularPrimitives';

interface PresetsManagerViewProps {
  stagedConfig: StudioConfig;
  presets: SavedStudioPreset[];
  hasPrevious: boolean;
  onSavePreset: (name: string, description: string, config: StudioConfig) => void;
  onLoadPreset: (preset: SavedStudioPreset, applyImmediately: boolean) => void;
  onRenamePreset: (id: string, name: string, description: string) => void;
  onDuplicatePreset: (id: string) => void;
  onDeletePreset: (id: string) => void;
  onRestorePrevious: () => void;
  onImportPreset: (name: string, description: string, config: StudioConfig) => void;
}

export const PresetsManagerView: React.FC<PresetsManagerViewProps> = ({
  stagedConfig,
  presets,
  hasPrevious,
  onSavePreset,
  onLoadPreset,
  onRenamePreset,
  onDuplicatePreset,
  onDeletePreset,
  onRestorePrevious,
  onImportPreset,
}) => {
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [showImport, setShowImport] = useState(false);

  const ink = stagedConfig.typography.inkColor;
  const muted = stagedConfig.typography.mutedColor;
  const borderColor = stagedConfig.card.borderColor;
  const baseSys = getDesignSystemById(stagedConfig.baseSystemId);
  const mixedCount = countMixedModules(stagedConfig);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePreset(newName.trim() || `${baseSys.name} Mix`, newDesc.trim() || `${mixedCount} mixed modules`, stagedConfig);
    setNewName('');
    setNewDesc('');
  };

  const handleExport = () => {
    const payload = JSON.stringify({ name: `${baseSys.name} Custom`, config: stagedConfig }, null, 2);
    setJsonText(payload);
    setShowImport(true);
    setJsonError(null);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(payload).catch(() => undefined);
    }
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(jsonText);
      const rawCfg = parsed?.config ?? parsed;
      const cfg = sanitizeStudioConfig(rawCfg);
      onImportPreset(parsed?.name || 'Imported Design', 'Imported from JSON', cfg);
      setShowImport(false);
      setJsonText('');
      setJsonError(null);
    } catch {
      setJsonError('Could not parse JSON. Paste a valid LAWNCHER studio preset JSON.');
    }
  };

  return (
    <div className="space-y-5">
      {/* Save Current Configuration */}
      <form
        onSubmit={handleCreate}
        className="space-y-3 rounded-xl border p-4"
        style={{ borderColor, backgroundColor: hexToRgba(stagedConfig.card.fillColor, 0.78) }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 style={getHeadingStyle(stagedConfig, 1.02)}>Save Current Design</h3>
            <p style={getBodyStyle(stagedConfig, true, 12)}>
              Base: {baseSys.name} · {mixedCount} mixed module{mixedCount === 1 ? '' : 's'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {hasPrevious && (
              <ModularButton config={stagedConfig} tone="secondary" icon={<RotateCcw size={12} />} onClick={onRestorePrevious}>
                Restore Last
              </ModularButton>
            )}
            <ModularButton config={stagedConfig} tone="secondary" icon={<Download size={12} />} onClick={handleExport}>
              Export JSON
            </ModularButton>
            <ModularButton config={stagedConfig} tone="secondary" icon={<Upload size={12} />} onClick={() => setShowImport((v) => !v)}>
              Import
            </ModularButton>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Preset name (e.g. Weekend Editorial)"
            className="rounded-lg border px-3 py-2 text-xs focus:outline-none sm:col-span-5"
            style={{ borderColor, backgroundColor: hexToRgba(stagedConfig.background.baseColor, 0.6), color: ink }}
          />
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Short note (optional)"
            className="rounded-lg border px-3 py-2 text-xs focus:outline-none sm:col-span-5"
            style={{ borderColor, backgroundColor: hexToRgba(stagedConfig.background.baseColor, 0.6), color: ink }}
          />
          <ModularButton type="submit" config={stagedConfig} tone="primary" icon={<Plus size={13} />} className="sm:col-span-2">
            Save
          </ModularButton>
        </div>

        {showImport && (
          <div className="space-y-2 border-t pt-3" style={{ borderColor }}>
            <textarea
              value={jsonText}
              onChange={(e) => {
                setJsonText(e.target.value);
                setJsonError(null);
              }}
              rows={5}
              placeholder="Paste studio preset JSON here..."
              className="w-full rounded-lg border p-2.5 text-[11px] focus:outline-none"
              style={{ borderColor, backgroundColor: hexToRgba(stagedConfig.background.baseColor, 0.7), color: ink, ...getMonoStyle(stagedConfig, 11) }}
            />
            {jsonError && <div className="text-xs text-red-400">{jsonError}</div>}
            <div className="flex justify-end gap-2">
              <ModularButton config={stagedConfig} tone="secondary" onClick={() => setShowImport(false)}>
                Close
              </ModularButton>
              <ModularButton config={stagedConfig} tone="primary" onClick={handleImport}>
                Import & Save
              </ModularButton>
            </div>
          </div>
        )}
      </form>

      {/* Saved Presets List */}
      {presets.length === 0 ? (
        <div
          className="rounded-xl border border-dashed px-6 py-10 text-center"
          style={{ borderColor, color: muted }}
        >
          <p className="text-sm font-semibold" style={{ color: ink }}>No saved presets yet</p>
          <p className="mt-1 text-xs">
            Mix modules from any of the 20 designs, tweak individual controls, and save your favorite combinations here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {presets.map((p) => {
            const isEditing = editingId === p.id;
            const pBase = getDesignSystemById(p.config.baseSystemId);
            const pMixed = countMixedModules(p.config);
            return (
              <div
                key={p.id}
                className="overflow-hidden rounded-xl border"
                style={{ borderColor, backgroundColor: hexToRgba(stagedConfig.card.fillColor, 0.85) }}
              >
                <div className="pointer-events-none h-36 overflow-hidden border-b" style={{ borderColor }}>
                  <LeftWingSurface config={p.config} previewMode />
                </div>
                <div className="space-y-3 p-3.5">
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full rounded border px-2.5 py-1.5 text-xs focus:outline-none"
                        style={{ borderColor, backgroundColor: 'transparent', color: ink }}
                      />
                      <input
                        type="text"
                        value={editDesc}
                        onChange={(e) => setEditDesc(e.target.value)}
                        className="w-full rounded border px-2.5 py-1.5 text-xs focus:outline-none"
                        style={{ borderColor, backgroundColor: 'transparent', color: ink }}
                      />
                      <div className="flex justify-end gap-1.5">
                        <ModularButton config={stagedConfig} tone="secondary" onClick={() => setEditingId(null)}>
                          Cancel
                        </ModularButton>
                        <ModularButton
                          config={stagedConfig}
                          tone="primary"
                          icon={<Check size={12} />}
                          onClick={() => {
                            onRenamePreset(p.id, editName, editDesc);
                            setEditingId(null);
                          }}
                        >
                          Save
                        </ModularButton>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="truncate font-bold" style={getHeadingStyle(stagedConfig, 0.94)}>{p.name}</h4>
                          <span style={{ ...getMonoStyle(stagedConfig, 10), color: muted }}>
                            {new Date(p.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[11px]" style={{ color: muted }}>
                          {p.description} · {pBase.name} ({pMixed} mixed)
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <ModularButton config={stagedConfig} tone="primary" onClick={() => onLoadPreset(p, true)}>
                          Apply
                        </ModularButton>
                        <ModularButton config={stagedConfig} tone="secondary" onClick={() => onLoadPreset(p, false)}>
                          Edit
                        </ModularButton>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(p.id);
                            setEditName(p.name);
                            setEditDesc(p.description);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-md border hover:opacity-80"
                          style={{ borderColor, color: ink }}
                          title="Rename preset"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDuplicatePreset(p.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-md border hover:opacity-80"
                          style={{ borderColor, color: ink }}
                          title="Duplicate preset"
                        >
                          <Copy size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeletePreset(p.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-red-500/35 text-red-400 hover:bg-red-500/15"
                          title="Delete preset"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
