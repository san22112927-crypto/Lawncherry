import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  CURATED_ACCENT_SWATCHES,
  CURATED_STUDIO_FONTS,
  DESIGN_SYSTEMS,
  getDesignSystemById,
  mixModuleFromSystem,
  resetModuleToBase,
} from '../../data/designSystems';
import {
  BackgroundMode,
  ButtonIconPlacement,
  ButtonShapePreset,
  ButtonSizePreset,
  ButtonVariant,
  CardLayoutStyle,
  ClockSurfaceStyle,
  EntranceAnim,
  ExitAnim,
  MaxWidthMode,
  MiniClockStyle,
  NavIconStyle,
  NavIndicatorStyle,
  NavLayoutStyle,
  STUDIO_CATEGORIES,
  SelectionAnim,
  ShapePreset,
  StudioCategoryId,
  StudioConfig,
  TextAlignOption,
  TextCaseOption,
  WidgetHeaderStyle,
  WingArrangement,
} from '../../types/studio';
import { getBodyStyle, getHeadingStyle, getMonoStyle, hexToRgba } from './ModularPrimitives';

interface StudioInspectorProps {
  config: StudioConfig;
  selectedCategory: StudioCategoryId;
  onSelectCategory: (cat: StudioCategoryId) => void;
  onChange: (next: StudioConfig) => void;
}

const SliderRow: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  ink: string;
  muted: string;
  accent: string;
  onChange: (val: number) => void;
}> = ({ label, value, min, max, step = 1, suffix = '', ink, muted, accent, onChange }) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between text-xs">
      <span style={{ color: ink }}>{label}</span>
      <span className="tabular-nums font-medium" style={{ color: muted }}>
        {Number.isInteger(step) ? Math.round(value) : value.toFixed(2)}
        {suffix}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="h-1.5 w-full cursor-pointer appearance-none rounded-full"
      style={{
        accentColor: accent,
        backgroundColor: hexToRgba(ink, 0.16),
      }}
    />
  </div>
);

const ColorRow: React.FC<{
  label: string;
  value: string;
  ink: string;
  borderColor: string;
  swatches?: boolean;
  onChange: (val: string) => void;
}> = ({ label, value, ink, borderColor, swatches = false, onChange }) => {
  const safeHex = value.startsWith('#') && (value.length === 7 || value.length === 4) ? value : '#1C1F24';
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs" style={{ color: ink }}>{label}</span>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={safeHex.length === 4 ? `#${safeHex[1]}${safeHex[1]}${safeHex[2]}${safeHex[2]}${safeHex[3]}${safeHex[3]}` : safeHex}
            onChange={(e) => onChange(e.target.value)}
            className="h-7 w-9 cursor-pointer rounded border bg-transparent"
            style={{ borderColor }}
          />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-24 rounded border bg-transparent px-2 py-1 text-[11px] tabular-nums focus:outline-none"
            style={{ borderColor, color: ink }}
          />
        </div>
      </div>
      {swatches && (
        <div className="flex flex-wrap gap-1.5">
          {CURATED_ACCENT_SWATCHES.map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => onChange(hex)}
              className="h-5 w-5 rounded-full border transition hover:scale-110"
              style={{
                backgroundColor: hex,
                borderColor: value.toLowerCase() === hex.toLowerCase() ? ink : 'rgba(128,128,128,0.4)',
                boxShadow: value.toLowerCase() === hex.toLowerCase() ? `0 0 0 2px ${hexToRgba(hex, 0.45)}` : undefined,
              }}
              aria-label={`Set ${label} to ${hex}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

function SegmentedPicker<T extends string>({
  label,
  options,
  value,
  ink,
  muted,
  accent,
  activeInk,
  borderColor,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  ink: string;
  muted: string;
  accent: string;
  activeInk: string;
  borderColor: string;
  onChange: (v: T) => void;
}) {
  return (
    <div className="space-y-1.5">
      <div className="text-xs font-medium" style={{ color: muted }}>{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className="rounded-md border px-2.5 py-1.5 text-[11px] font-medium capitalize transition active:scale-95"
              style={{
                borderColor: active ? accent : borderColor,
                backgroundColor: active ? accent : 'transparent',
                color: active ? activeInk : ink,
              }}
            >
              {opt.replace(/-/g, ' ')}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const ToggleRow: React.FC<{
  label: string;
  checked: boolean;
  ink: string;
  accent: string;
  borderColor: string;
  onChange: (val: boolean) => void;
}> = ({ label, checked, ink, accent, borderColor, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className="flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition"
    style={{ borderColor, color: ink }}
  >
    <span>{label}</span>
    <span
      className="flex h-5 w-9 items-center rounded-full p-0.5 transition"
      style={{ backgroundColor: checked ? accent : hexToRgba(ink, 0.18) }}
    >
      <span
        className={`h-4 w-4 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-4' : 'translate-x-0'
        }`}
      />
    </span>
  </button>
);

export const StudioInspector: React.FC<StudioInspectorProps> = ({
  config,
  selectedCategory,
  onSelectCategory,
  onChange,
}) => {
  const ink = config.typography.inkColor;
  const muted = config.typography.mutedColor;
  const accent = config.button.fillColor;
  const activeInk = config.button.textColor;
  const borderColor = config.card.borderColor;
  const currentMod = config[selectedCategory];
  const sourceSystem = getDesignSystemById(currentMod.sourceSystemId);
  const catMeta = STUDIO_CATEGORIES.find((c) => c.id === selectedCategory)!;

  return (
    <div className="space-y-4">
      {/* 9-Category Selector Strip */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
        {STUDIO_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          const isMixed = config[cat.id].sourceSystemId !== config.baseSystemId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition"
              style={{
                borderColor: active ? accent : borderColor,
                backgroundColor: active ? accent : hexToRgba(config.card.fillColor, 0.72),
                color: active ? activeInk : ink,
              }}
            >
              <span>{cat.shortLabel}</span>
              {isMixed && !active && (
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} title="Mixed from another design" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Category Header + Reset Module */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor }}>
        <div>
          <h3 style={getHeadingStyle(config, 1.05)}>{catMeta.label}</h3>
          <p style={getBodyStyle(config, true, 12)}>
            {catMeta.description} · Source: {sourceSystem.name}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange(resetModuleToBase(config, selectedCategory))}
          className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition hover:opacity-80"
          style={{ borderColor, color: ink }}
        >
          <RotateCcw size={12} />
          Reset {catMeta.shortLabel}
        </button>
      </div>

      {/* Mix-and-Match Picker: Pull this module from ANY of the 20 designs */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px]" style={{ color: muted }}>
          <span>Mix {catMeta.shortLabel} from any of the 20 designs</span>
          <span style={getMonoStyle(config, 10)}>Base #{getDesignSystemById(config.baseSystemId).number}</span>
        </div>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
          {DESIGN_SYSTEMS.map((sys) => {
            const active = currentMod.sourceSystemId === sys.id;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => onChange(mixModuleFromSystem(config, selectedCategory, sys))}
                className="flex shrink-0 items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition active:scale-95"
                style={{
                  borderColor: active ? accent : borderColor,
                  backgroundColor: active ? hexToRgba(accent, 0.16) : hexToRgba(config.card.fillColor, 0.6),
                  color: ink,
                }}
              >
                <span className="flex gap-0.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-black/20" style={{ backgroundColor: sys.swatches[0] }} />
                  <span className="h-2.5 w-2.5 rounded-full border border-black/20" style={{ backgroundColor: sys.swatches[2] }} />
                </span>
                <span className="whitespace-nowrap">
                  {sys.number}. {sys.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category-Specific Individual Controls */}
      <div
        className="space-y-4 rounded-xl border p-4"
        style={{
          borderColor,
          backgroundColor: hexToRgba(config.card.elevatedColor, 0.35),
        }}
      >
        {selectedCategory === 'background' && (
          <>
            <SegmentedPicker<BackgroundMode>
              label="Surface Mode"
              options={['solid', 'gradient', 'layered', 'glass', 'dot-grid', 'wireframe', 'paper', 'duotone', 'editorial-rule', 'radial-glow', 'split-tone', 'scanline']}
              value={config.background.mode}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(mode) => onChange({ ...config, background: { ...config.background, mode } })}
            />
            <ToggleRow
              label="Light Surface Polarity"
              checked={config.background.isLight}
              ink={ink} accent={accent} borderColor={borderColor}
              onChange={(isLight) => onChange({ ...config, background: { ...config.background, isLight } })}
            />
            <ColorRow
              label="Base Color"
              value={config.background.baseColor}
              ink={ink} borderColor={borderColor}
              onChange={(baseColor) => onChange({ ...config, background: { ...config.background, baseColor } })}
            />
            <ColorRow
              label="Secondary Color"
              value={config.background.secondaryColor}
              ink={ink} borderColor={borderColor}
              onChange={(secondaryColor) => onChange({ ...config, background: { ...config.background, secondaryColor } })}
            />
            <ColorRow
              label="Accent Glow Tint"
              value={config.background.accentTint}
              ink={ink} borderColor={borderColor} swatches
              onChange={(accentTint) => onChange({ ...config, background: { ...config.background, accentTint } })}
            />
            <SliderRow label="Opacity" value={config.background.opacity} min={0.35} max={1} step={0.01} ink={ink} muted={muted} accent={accent}
              onChange={(opacity) => onChange({ ...config, background: { ...config.background, opacity } })}
            />
            <SliderRow label="Backdrop Blur" value={config.background.blurPx} min={0} max={36} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(blurPx) => onChange({ ...config, background: { ...config.background, blurPx } })}
            />
            <SliderRow label="Pattern Strength" value={config.background.patternStrength} min={0} max={1} step={0.05} ink={ink} muted={muted} accent={accent}
              onChange={(patternStrength) => onChange({ ...config, background: { ...config.background, patternStrength } })}
            />
          </>
        )}

        {selectedCategory === 'card' && (
          <>
            <SegmentedPicker<CardLayoutStyle>
              label="Card Treatment"
              options={['standard', 'floating', 'bordered', 'layered-stack', 'editorial-ruled', 'flat-tile', 'notch', 'split-header', 'compact-strip', 'pill-island', 'offset-shadow', 'glass-frost', 'minimal-open', 'chamfer']}
              value={config.card.layout}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(layout) => onChange({ ...config, card: { ...config.card, layout } })}
            />
            <ColorRow label="Fill Color" value={config.card.fillColor} ink={ink} borderColor={borderColor}
              onChange={(fillColor) => onChange({ ...config, card: { ...config.card, fillColor } })}
            />
            <ColorRow label="Border Color" value={config.card.borderColor} ink={ink} borderColor={borderColor}
              onChange={(borderColor) => onChange({ ...config, card: { ...config.card, borderColor } })}
            />
            <SliderRow label="Corner Radius" value={config.card.cornerRadiusPx} min={0} max={36} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(cornerRadiusPx) => onChange({ ...config, card: { ...config.card, cornerRadiusPx } })}
            />
            <SliderRow label="Border Width" value={config.card.borderWidthPx} min={0} max={3} step={0.5} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(borderWidthPx) => onChange({ ...config, card: { ...config.card, borderWidthPx } })}
            />
            <SliderRow label="Elevation" value={config.card.elevation} min={0} max={4} step={0.5} ink={ink} muted={muted} accent={accent}
              onChange={(elevation) => onChange({ ...config, card: { ...config.card, elevation } })}
            />
            <SliderRow label="Inner Padding" value={config.card.paddingPx} min={8} max={28} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(paddingPx) => onChange({ ...config, card: { ...config.card, paddingPx } })}
            />
            <SliderRow label="Opacity" value={config.card.opacity} min={0.25} max={1} step={0.02} ink={ink} muted={muted} accent={accent}
              onChange={(opacity) => onChange({ ...config, card: { ...config.card, opacity } })}
            />
          </>
        )}

        {selectedCategory === 'typography' && (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs">
                <span style={{ color: muted }}>Display Font</span>
                <select
                  value={config.typography.displayFont}
                  onChange={(e) => onChange({ ...config, typography: { ...config.typography, displayFont: e.target.value } })}
                  className="w-full rounded-lg border px-2.5 py-2 text-xs focus:outline-none"
                  style={{ borderColor, backgroundColor: config.card.fillColor, color: ink }}
                >
                  {CURATED_STUDIO_FONTS.map((f) => (
                    <option key={f.id} value={f.id}>{f.label} ({f.group})</option>
                  ))}
                </select>
              </label>
              <label className="space-y-1 text-xs">
                <span style={{ color: muted }}>Body Font</span>
                <select
                  value={config.typography.bodyFont}
                  onChange={(e) => onChange({ ...config, typography: { ...config.typography, bodyFont: e.target.value } })}
                  className="w-full rounded-lg border px-2.5 py-2 text-xs focus:outline-none"
                  style={{ borderColor, backgroundColor: config.card.fillColor, color: ink }}
                >
                  {CURATED_STUDIO_FONTS.map((f) => (
                    <option key={f.id} value={f.id}>{f.label} ({f.group})</option>
                  ))}
                </select>
              </label>
            </div>
            <ColorRow label="Primary Text Color" value={config.typography.inkColor} ink={ink} borderColor={borderColor}
              onChange={(inkColor) => onChange({ ...config, typography: { ...config.typography, inkColor } })}
            />
            <ColorRow label="Muted Text Color" value={config.typography.mutedColor} ink={ink} borderColor={borderColor}
              onChange={(mutedColor) => onChange({ ...config, typography: { ...config.typography, mutedColor } })}
            />
            <SliderRow label="Type Scale" value={config.typography.scale} min={0.85} max={1.25} step={0.02} suffix="x" ink={ink} muted={muted} accent={accent}
              onChange={(scale) => onChange({ ...config, typography: { ...config.typography, scale } })}
            />
            <SliderRow label="Heading Weight" value={config.typography.headingWeight} min={400} max={800} step={100} ink={ink} muted={muted} accent={accent}
              onChange={(headingWeight) => onChange({ ...config, typography: { ...config.typography, headingWeight } })}
            />
            <SliderRow label="Letter Spacing" value={config.typography.letterSpacingEm} min={-0.04} max={0.1} step={0.005} suffix="em" ink={ink} muted={muted} accent={accent}
              onChange={(letterSpacingEm) => onChange({ ...config, typography: { ...config.typography, letterSpacingEm } })}
            />
            <SliderRow label="Line Height" value={config.typography.lineHeight} min={1.15} max={1.75} step={0.05} ink={ink} muted={muted} accent={accent}
              onChange={(lineHeight) => onChange({ ...config, typography: { ...config.typography, lineHeight } })}
            />
            <SegmentedPicker<TextAlignOption>
              label="Heading Alignment"
              options={['left', 'center', 'right']}
              value={config.typography.align}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(align) => onChange({ ...config, typography: { ...config.typography, align } })}
            />
            <SegmentedPicker<TextCaseOption>
              label="Heading Case"
              options={['normal', 'title', 'upper']}
              value={config.typography.headingCase}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(headingCase) => onChange({ ...config, typography: { ...config.typography, headingCase } })}
            />
          </>
        )}

        {selectedCategory === 'button' && (
          <>
            <SegmentedPicker<ButtonVariant>
              label="Button Style"
              options={['filled', 'outlined', 'tonal', 'ghost', 'brutal-offset', 'pill-capsule', 'sharp-tab', 'underline']}
              value={config.button.variant}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(variant) => onChange({ ...config, button: { ...config.button, variant } })}
            />
            <SegmentedPicker<ButtonShapePreset>
              label="Shape"
              options={['pill', 'rounded', 'squircle', 'square', 'chamfer']}
              value={config.button.shape}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(shape) => onChange({ ...config, button: { ...config.button, shape } })}
            />
            <SegmentedPicker<ButtonSizePreset>
              label="Size"
              options={['compact', 'medium', 'large']}
              value={config.button.size}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(size) => onChange({ ...config, button: { ...config.button, size } })}
            />
            <SegmentedPicker<ButtonIconPlacement>
              label="Icon Placement"
              options={['start', 'end', 'icon-only', 'top']}
              value={config.button.iconPlacement}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(iconPlacement) => onChange({ ...config, button: { ...config.button, iconPlacement } })}
            />
            <ColorRow label="Accent Fill" value={config.button.fillColor} ink={ink} borderColor={borderColor} swatches
              onChange={(fillColor) => onChange({ ...config, button: { ...config.button, fillColor } })}
            />
            <ColorRow label="On-Accent Text" value={config.button.textColor} ink={ink} borderColor={borderColor}
              onChange={(textColor) => onChange({ ...config, button: { ...config.button, textColor } })}
            />
            <SliderRow label="Opacity" value={config.button.opacity} min={0.5} max={1} step={0.02} ink={ink} muted={muted} accent={accent}
              onChange={(opacity) => onChange({ ...config, button: { ...config.button, opacity } })}
            />
          </>
        )}

        {selectedCategory === 'navigation' && (
          <>
            <SegmentedPicker<NavLayoutStyle>
              label="Navigation Position & Layout"
              options={['top-tabs', 'bottom-bar', 'rail-left', 'segmented-strip', 'editorial-index', 'floating-dock', 'minimal-text', 'grid-tiles']}
              value={config.navigation.layout}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(layout) => onChange({ ...config, navigation: { ...config.navigation, layout } })}
            />
            <SegmentedPicker<NavIndicatorStyle>
              label="Active Indicator"
              options={['pill', 'underline', 'dot', 'border-box', 'filled-block', 'side-bar']}
              value={config.navigation.indicator}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(indicator) => onChange({ ...config, navigation: { ...config.navigation, indicator } })}
            />
            <SegmentedPicker<NavIconStyle>
              label="Icon Display"
              options={['visible', 'active-only', 'hidden']}
              value={config.navigation.iconStyle}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(iconStyle) => onChange({ ...config, navigation: { ...config.navigation, iconStyle } })}
            />
            <ColorRow label="Active Color" value={config.navigation.activeColor} ink={ink} borderColor={borderColor} swatches
              onChange={(activeColor) => onChange({ ...config, navigation: { ...config.navigation, activeColor } })}
            />
            <ColorRow label="Bar Background" value={config.navigation.bgColor} ink={ink} borderColor={borderColor}
              onChange={(bgColor) => onChange({ ...config, navigation: { ...config.navigation, bgColor } })}
            />
            <SliderRow label="Background Opacity" value={config.navigation.bgOpacity} min={0} max={1} step={0.02} ink={ink} muted={muted} accent={accent}
              onChange={(bgOpacity) => onChange({ ...config, navigation: { ...config.navigation, bgOpacity } })}
            />
            <SliderRow label="Item Spacing" value={config.navigation.itemSpacingPx} min={2} max={18} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(itemSpacingPx) => onChange({ ...config, navigation: { ...config.navigation, itemSpacingPx } })}
            />
          </>
        )}

        {selectedCategory === 'clock' && (
          <>
            <SegmentedPicker<MiniClockStyle>
              label="Clock Style"
              options={['swiss-split', 'minimal-inline', 'editorial-stacked', 'analog-dial', 'split-flap', 'mono-hud', 'orbit-ring', 'word-prose', 'bento-quad', 'brutalist-box']}
              value={config.clock.style}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(style) => onChange({ ...config, clock: { ...config.clock, style } })}
            />
            <SegmentedPicker<ClockSurfaceStyle>
              label="Surface Frame"
              options={['none', 'card', 'pill', 'bordered', 'split-band', 'badge']}
              value={config.clock.surface}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(surface) => onChange({ ...config, clock: { ...config.clock, surface } })}
            />
            <SegmentedPicker<TextAlignOption>
              label="Alignment"
              options={['left', 'center', 'right']}
              value={config.clock.align}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(align) => onChange({ ...config, clock: { ...config.clock, align } })}
            />
            <label className="block space-y-1 text-xs">
              <span style={{ color: muted }}>Clock Font</span>
              <select
                value={config.clock.font}
                onChange={(e) => onChange({ ...config, clock: { ...config.clock, font: e.target.value } })}
                className="w-full rounded-lg border px-2.5 py-2 text-xs focus:outline-none"
                style={{ borderColor, backgroundColor: config.card.fillColor, color: ink }}
              >
                {CURATED_STUDIO_FONTS.map((f) => (
                  <option key={f.id} value={f.id}>{f.label}</option>
                ))}
              </select>
            </label>
            <SliderRow label="Clock Size" value={config.clock.sizePx} min={20} max={52} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(sizePx) => onChange({ ...config, clock: { ...config.clock, sizePx } })}
            />
            <ColorRow label="Accent Color" value={config.clock.accentColor} ink={ink} borderColor={borderColor} swatches
              onChange={(accentColor) => onChange({ ...config, clock: { ...config.clock, accentColor } })}
            />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <ToggleRow label="Show Date" checked={config.clock.showDate} ink={ink} accent={accent} borderColor={borderColor}
                onChange={(showDate) => onChange({ ...config, clock: { ...config.clock, showDate } })}
              />
              <ToggleRow label="Seconds" checked={config.clock.showSeconds} ink={ink} accent={accent} borderColor={borderColor}
                onChange={(showSeconds) => onChange({ ...config, clock: { ...config.clock, showSeconds } })}
              />
              <ToggleRow label="24-Hour" checked={config.clock.use24Hour} ink={ink} accent={accent} borderColor={borderColor}
                onChange={(use24Hour) => onChange({ ...config, clock: { ...config.clock, use24Hour } })}
              />
            </div>
          </>
        )}

        {selectedCategory === 'widget' && (
          <>
            <SegmentedPicker<WingArrangement>
              label="Left Wing Layout Architecture"
              options={['vertical-deck', 'bento-grid', 'rail-split', 'editorial-index', 'console-shelf', 'dense-dashboard', 'floating-islands', 'minimal-rows']}
              value={config.widget.arrangement}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(arrangement) => onChange({ ...config, widget: { ...config.widget, arrangement } })}
            />
            <SegmentedPicker<WidgetHeaderStyle>
              label="Card Header Style"
              options={['bar', 'minimal', 'floating-tag', 'integrated', 'hidden']}
              value={config.widget.headerStyle}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(headerStyle) => onChange({ ...config, widget: { ...config.widget, headerStyle } })}
            />
            <SliderRow label="Card Radius" value={config.widget.radiusPx} min={0} max={34} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(radiusPx) => onChange({ ...config, widget: { ...config.widget, radiusPx } })}
            />
            <SliderRow label="Border Width" value={config.widget.borderWidthPx} min={0} max={3} step={0.5} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(borderWidthPx) => onChange({ ...config, widget: { ...config.widget, borderWidthPx } })}
            />
            <SliderRow label="Card Padding" value={config.widget.paddingPx} min={8} max={26} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(paddingPx) => onChange({ ...config, widget: { ...config.widget, paddingPx } })}
            />
            <SliderRow label="Spacing Gap" value={config.widget.gapPx} min={6} max={24} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(gapPx) => onChange({ ...config, widget: { ...config.widget, gapPx } })}
            />
            <SliderRow label="Surface Opacity" value={config.widget.bgOpacity} min={0.2} max={1} step={0.02} ink={ink} muted={muted} accent={accent}
              onChange={(bgOpacity) => onChange({ ...config, widget: { ...config.widget, bgOpacity } })}
            />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <ToggleRow label="Show Header Dividers" checked={config.widget.showDividers} ink={ink} accent={accent} borderColor={borderColor}
                onChange={(showDividers) => onChange({ ...config, widget: { ...config.widget, showDividers } })}
              />
              <ToggleRow label="Show Meta Label" checked={config.widget.showCountBadge} ink={ink} accent={accent} borderColor={borderColor}
                onChange={(showCountBadge) => onChange({ ...config, widget: { ...config.widget, showCountBadge } })}
              />
            </div>
          </>
        )}

        {selectedCategory === 'effects' && (
          <>
            <SegmentedPicker<EntranceAnim>
              label="Entrance Animation"
              options={['slide-left', 'fade-scale', 'rise-up', 'split-reveal', 'snap-instant', 'spring-bounce']}
              value={config.effects.entrance}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(entrance) => onChange({ ...config, effects: { ...config.effects, entrance } })}
            />
            <SegmentedPicker<ExitAnim>
              label="Exit Animation"
              options={['slide-left', 'fade-out', 'scale-down', 'instant']}
              value={config.effects.exit}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(exit) => onChange({ ...config, effects: { ...config.effects, exit } })}
            />
            <SegmentedPicker<SelectionAnim>
              label="Selection Feedback"
              options={['scale-pop', 'ink-shift', 'underline-sweep', 'glow-ring', 'press-indent']}
              value={config.effects.selection}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(selection) => onChange({ ...config, effects: { ...config.effects, selection } })}
            />
            <SliderRow label="Transition Duration" value={config.effects.durationMs} min={0} max={500} step={10} suffix="ms" ink={ink} muted={muted} accent={accent}
              onChange={(durationMs) => onChange({ ...config, effects: { ...config.effects, durationMs } })}
            />
            <SliderRow label="Blur Intensity" value={config.effects.blurPx} min={0} max={32} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(blurPx) => onChange({ ...config, effects: { ...config.effects, blurPx } })}
            />
            <SliderRow label="Shadow Intensity" value={config.effects.shadowIntensity} min={0} max={1} step={0.05} ink={ink} muted={muted} accent={accent}
              onChange={(shadowIntensity) => onChange({ ...config, effects: { ...config.effects, shadowIntensity } })}
            />
          </>
        )}

        {selectedCategory === 'shape' && (
          <>
            <SegmentedPicker<ShapePreset>
              label="Shape Language Preset"
              options={['pill', 'soft', 'balanced', 'tight', 'sharp', 'chamfer', 'editorial', 'console']}
              value={config.shape.preset}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(preset) => {
                const map: Record<ShapePreset, { c: number; p: number; k: number }> = {
                  pill: { c: 28, p: 32, k: 999 },
                  soft: { c: 22, p: 26, k: 16 },
                  balanced: { c: 12, p: 16, k: 8 },
                  tight: { c: 6, p: 8, k: 4 },
                  sharp: { c: 0, p: 0, k: 0 },
                  chamfer: { c: 8, p: 10, k: 4 },
                  editorial: { c: 14, p: 18, k: 10 },
                  console: { c: 16, p: 22, k: 12 },
                };
                const r = map[preset];
                onChange({
                  ...config,
                  shape: { ...config.shape, preset, cardRadiusPx: r.c, panelRadiusPx: r.p, controlRadiusPx: r.k },
                  card: { ...config.card, cornerRadiusPx: r.c, layout: preset === 'chamfer' ? 'chamfer' : config.card.layout },
                  widget: { ...config.widget, radiusPx: r.c },
                });
              }}
            />
            <SegmentedPicker<MaxWidthMode>
              label="Container Width"
              options={['narrow', 'standard', 'wide', 'full']}
              value={config.shape.maxWidth}
              ink={ink} muted={muted} accent={accent} activeInk={activeInk} borderColor={borderColor}
              onChange={(maxWidth) => onChange({ ...config, shape: { ...config.shape, maxWidth } })}
            />
            <SliderRow label="Card Radius" value={config.shape.cardRadiusPx} min={0} max={34} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(cardRadiusPx) => onChange({ ...config, shape: { ...config.shape, cardRadiusPx } })}
            />
            <SliderRow label="Outer Padding" value={config.shape.outerPaddingPx} min={12} max={36} suffix="px" ink={ink} muted={muted} accent={accent}
              onChange={(outerPaddingPx) => onChange({ ...config, shape: { ...config.shape, outerPaddingPx } })}
            />
            <SliderRow label="Spacing Scale" value={config.shape.spacingScale} min={0.75} max={1.35} step={0.05} suffix="x" ink={ink} muted={muted} accent={accent}
              onChange={(spacingScale) => onChange({ ...config, shape: { ...config.shape, spacingScale } })}
            />
          </>
        )}
      </div>
    </div>
  );
};
