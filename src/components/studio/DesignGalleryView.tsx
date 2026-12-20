import React, { useMemo, useState } from 'react';
import { Check, Eye, RotateCcw, Sparkles } from 'lucide-react';
import { DESIGN_SYSTEMS } from '../../data/designSystems';
import { DesignSystem, StudioConfig } from '../../types/studio';
import { LeftWingSurface } from './LeftWingSurface';
import {
  ModularButton,
  getBodyStyle,
  getCardStyle,
  getHeadingStyle,
  getMonoStyle,
  hexToRgba,
} from './ModularPrimitives';

interface DesignGalleryViewProps {
  stagedConfig: StudioConfig;
  activeBaseId: string;
  hasPrevious: boolean;
  onSelectPreview: (sys: DesignSystem) => void;
  onApplySystem: (sys: DesignSystem) => void;
  onRestorePrevious: () => void;
}

const FAMILIES = ['All', 'Minimal', 'Editorial', 'Glass', 'Geometric', 'Tactile', 'Console', 'Technical', 'Spatial'] as const;

export const DesignGalleryView: React.FC<DesignGalleryViewProps> = ({
  stagedConfig,
  activeBaseId,
  hasPrevious,
  onSelectPreview,
  onApplySystem,
  onRestorePrevious,
}) => {
  const [family, setFamily] = useState<(typeof FAMILIES)[number]>('All');
  const [polarity, setPolarity] = useState<'all' | 'dark' | 'light'>('all');
  const [inspecting, setInspecting] = useState<DesignSystem | null>(null);

  const filtered = useMemo(
    () =>
      DESIGN_SYSTEMS.filter((d) => {
        if (family !== 'All' && d.family !== family) return false;
        if (polarity !== 'all' && d.polarity !== polarity) return false;
        return true;
      }),
    [family, polarity],
  );

  const ink = stagedConfig.typography.inkColor;
  const muted = stagedConfig.typography.mutedColor;
  const accent = stagedConfig.button.fillColor;

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {FAMILIES.map((f) => {
            const active = family === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFamily(f)}
                className="shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition"
                style={{
                  borderColor: active ? accent : stagedConfig.card.borderColor,
                  backgroundColor: active ? accent : hexToRgba(stagedConfig.card.fillColor, 0.7),
                  color: active ? stagedConfig.button.textColor : ink,
                }}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex rounded-lg border p-0.5"
            style={{ borderColor: stagedConfig.card.borderColor, backgroundColor: hexToRgba(stagedConfig.card.fillColor, 0.65) }}
          >
            {(['all', 'dark', 'light'] as const).map((p) => {
              const active = polarity === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPolarity(p)}
                  className="rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition"
                  style={{
                    backgroundColor: active ? accent : 'transparent',
                    color: active ? stagedConfig.button.textColor : muted,
                  }}
                >
                  {p}
                </button>
              );
            })}
          </div>
          {hasPrevious && (
            <ModularButton config={stagedConfig} tone="secondary" icon={<RotateCcw size={12} />} onClick={onRestorePrevious}>
              Previous
            </ModularButton>
          )}
        </div>
      </div>

      {/* Detailed Inspect Modal */}
      {inspecting && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setInspecting(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden shadow-2xl"
            style={{
              ...getCardStyle(stagedConfig, true),
              backgroundColor: hexToRgba(stagedConfig.card.fillColor, 0.99),
              padding: 0,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4" style={{ borderColor: stagedConfig.card.borderColor }}>
              <div>
                <div className="flex items-center gap-2">
                  <span style={{ ...getMonoStyle(stagedConfig, 11), color: inspecting.config.button.fillColor }}>
                    {String(inspecting.number).padStart(2, '0')}
                  </span>
                  <h3 style={getHeadingStyle(stagedConfig, 1.15)}>{inspecting.name}</h3>
                </div>
                <p style={getBodyStyle(stagedConfig, true, 12)}>
                  {inspecting.archetype} · {inspecting.family} · {inspecting.polarity} · Studio: {inspecting.config.studioLayout}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <ModularButton
                  config={stagedConfig}
                  tone="secondary"
                  onClick={() => {
                    onSelectPreview(inspecting);
                    setInspecting(null);
                  }}
                >
                  Stage & Edit
                </ModularButton>
                <ModularButton
                  config={stagedConfig}
                  tone="primary"
                  icon={<Check size={14} />}
                  onClick={() => {
                    onApplySystem(inspecting);
                    setInspecting(null);
                  }}
                >
                  Apply Design
                </ModularButton>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-4 overflow-y-auto p-5 md:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border md:col-span-7" style={{ borderColor: inspecting.config.card.borderColor, height: 380 }}>
                <LeftWingSurface config={inspecting.config} previewMode />
              </div>
              <div className="flex flex-col justify-between gap-3 md:col-span-5">
                <div className="space-y-2.5 text-xs">
                  <p style={getBodyStyle(stagedConfig, false, 13)}>{inspecting.tagline}</p>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    {[
                      ['Background', inspecting.config.background.mode],
                      ['Cards', inspecting.config.card.layout],
                      ['Wing Layout', inspecting.config.widget.arrangement],
                      ['Navigation', inspecting.config.navigation.layout],
                      ['Clock', inspecting.config.clock.style],
                      ['Buttons', inspecting.config.button.variant],
                      ['Motion', inspecting.config.effects.entrance],
                      ['Shapes', inspecting.config.shape.preset],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="rounded-lg border px-2.5 py-2"
                        style={{ borderColor: stagedConfig.card.borderColor, backgroundColor: hexToRgba(stagedConfig.card.elevatedColor, 0.45) }}
                      >
                        <div className="text-[10px]" style={{ color: muted }}>{k}</div>
                        <div className="truncate font-semibold capitalize" style={{ color: ink }}>{v.replace(/-/g, ' ')}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between border-t pt-3" style={{ borderColor: stagedConfig.card.borderColor }}>
                  <div className="flex items-center gap-1.5">
                    {inspecting.swatches.map((hex, i) => (
                      <span
                        key={i}
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setInspecting(null)}
                    className="text-xs font-medium hover:underline"
                    style={{ color: muted }}
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 20 Design Systems Grid — Each shows a REAL live rendered LeftWingSurface preview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((sys) => {
          const isStaged = stagedConfig.baseSystemId === sys.id;
          const isActive = activeBaseId === sys.id;
          return (
            <div
              key={sys.id}
              className="group flex flex-col overflow-hidden border transition"
              style={{
                borderRadius: `${Math.min(24, Math.max(4, stagedConfig.shape.cardRadiusPx))}px`,
                borderColor: isStaged ? accent : stagedConfig.card.borderColor,
                borderWidth: isStaged ? 2 : 1,
                backgroundColor: hexToRgba(stagedConfig.card.fillColor, 0.85),
              }}
            >
              {/* Live Rendered Mini Preview */}
              <div
                className="relative h-48 cursor-pointer overflow-hidden border-b"
                style={{ borderColor: stagedConfig.card.borderColor }}
                onClick={() => onSelectPreview(sys)}
              >
                <div className="pointer-events-none h-full w-full">
                  <LeftWingSurface config={sys.config} previewMode />
                </div>
                <div className="absolute right-2.5 top-2.5 flex items-center gap-1">
                  {sys.swatches.map((sw, i) => (
                    <span
                      key={i}
                      className="h-3 w-3 rounded-full border border-black/25 shadow-sm"
                      style={{ backgroundColor: sw }}
                    />
                  ))}
                </div>
              </div>

              {/* Meta & Actions */}
              <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="truncate font-bold" style={getHeadingStyle(stagedConfig, 0.94)}>
                      {String(sys.number).padStart(2, '0')}. {sys.name}
                    </h3>
                    <span className="shrink-0 text-[10px]" style={{ ...getMonoStyle(stagedConfig, 10), color: isActive ? accent : muted }}>
                      {isActive ? 'Active' : sys.polarity}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px]" style={{ color: muted }}>
                    {sys.archetype} · {sys.family} · {sys.config.widget.arrangement.replace('-', ' ')}
                  </div>
                  <p className="mt-1.5 line-clamp-2" style={getBodyStyle(stagedConfig, true, 12)}>
                    {sys.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <ModularButton
                    config={stagedConfig}
                    tone={isStaged ? 'primary' : 'secondary'}
                    className="flex-1"
                    icon={isStaged ? <Sparkles size={12} /> : undefined}
                    onClick={() => onSelectPreview(sys)}
                  >
                    {isStaged ? 'Editing' : 'Preview'}
                  </ModularButton>
                  <ModularButton
                    config={stagedConfig}
                    tone="secondary"
                    icon={<Eye size={12} />}
                    onClick={() => setInspecting(sys)}
                    title={`Inspect ${sys.name}`}
                  >
                    Inspect
                  </ModularButton>
                  <ModularButton
                    config={stagedConfig}
                    tone="primary"
                    onClick={() => onApplySystem(sys)}
                    title={`Apply ${sys.name}`}
                  >
                    Apply
                  </ModularButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
