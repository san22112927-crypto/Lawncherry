export type StudioCategoryId =
  | 'background'
  | 'card'
  | 'typography'
  | 'button'
  | 'navigation'
  | 'clock'
  | 'widget'
  | 'effects'
  | 'shape';

export interface StudioCategoryMeta {
  id: StudioCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export const STUDIO_CATEGORIES: StudioCategoryMeta[] = [
  { id: 'background', label: 'Backgrounds', shortLabel: 'Background', description: 'Surface mode, gradients, overlays, opacity & blur' },
  { id: 'card', label: 'Cards & Containers', shortLabel: 'Cards', description: 'Layout style, corners, borders, elevation & padding' },
  { id: 'typography', label: 'Typography', shortLabel: 'Type', description: 'Font pairing, scale, weights, spacing & alignment' },
  { id: 'button', label: 'Buttons & Controls', shortLabel: 'Buttons', description: 'Variants, shapes, sizes, icons & press feedback' },
  { id: 'navigation', label: 'Navigation', shortLabel: 'Nav', description: 'Layout bar, indicators, spacing & item styling' },
  { id: 'clock', label: 'Clock Presentation', shortLabel: 'Clock', description: 'Dial & prose styles, surface framing, date & seconds' },
  { id: 'widget', label: 'Widgets & Info Cards', shortLabel: 'Widgets', description: 'Arrangements, headers, padding, borders & density' },
  { id: 'effects', label: 'Effects & Animation', shortLabel: 'Motion', description: 'Entrance, exit, selection curves, speed & glow' },
  { id: 'shape', label: 'Shapes & Dimensions', shortLabel: 'Shape', description: 'Radius scale, outer/inner padding & width rules' },
];

export type BackgroundMode =
  | 'solid'
  | 'gradient'
  | 'layered'
  | 'glass'
  | 'dot-grid'
  | 'wireframe'
  | 'paper'
  | 'duotone'
  | 'editorial-rule'
  | 'radial-glow'
  | 'split-tone'
  | 'scanline';

export interface BackgroundModule {
  sourceSystemId: string;
  mode: BackgroundMode;
  baseColor: string;
  secondaryColor: string;
  overlayColor: string;
  accentTint: string;
  opacity: number; // 0.35 - 1
  blurPx: number; // 0 - 36
  patternStrength: number; // 0 - 1
  isLight: boolean;
}

export type CardLayoutStyle =
  | 'standard'
  | 'floating'
  | 'bordered'
  | 'layered-stack'
  | 'editorial-ruled'
  | 'flat-tile'
  | 'notch'
  | 'split-header'
  | 'compact-strip'
  | 'pill-island'
  | 'offset-shadow'
  | 'glass-frost'
  | 'minimal-open'
  | 'chamfer';

export interface CardModule {
  sourceSystemId: string;
  layout: CardLayoutStyle;
  fillColor: string;
  elevatedColor: string;
  borderColor: string;
  borderWidthPx: number; // 0 - 3
  cornerRadiusPx: number; // 0 - 36
  elevation: number; // 0 - 4
  paddingPx: number; // 8 - 28
  gapPx: number; // 6 - 24
  opacity: number; // 0.25 - 1
}

export type TextAlignOption = 'left' | 'center' | 'right';
export type TextCaseOption = 'normal' | 'title' | 'upper';

export interface TypographyModule {
  sourceSystemId: string;
  displayFont: string;
  bodyFont: string;
  monoFont: string;
  scale: number; // 0.85 - 1.25
  headingWeight: number; // 400 - 800
  bodyWeight: number; // 400 - 600
  letterSpacingEm: number; // -0.04 - 0.12
  lineHeight: number; // 1.15 - 1.75
  align: TextAlignOption;
  inkColor: string;
  mutedColor: string;
  headingCase: TextCaseOption;
}

export type ButtonVariant =
  | 'filled'
  | 'outlined'
  | 'tonal'
  | 'ghost'
  | 'brutal-offset'
  | 'pill-capsule'
  | 'sharp-tab'
  | 'underline';

export type ButtonShapePreset = 'pill' | 'rounded' | 'squircle' | 'square' | 'chamfer';
export type ButtonSizePreset = 'compact' | 'medium' | 'large';
export type ButtonIconPlacement = 'start' | 'end' | 'icon-only' | 'top';

export interface ButtonModule {
  sourceSystemId: string;
  variant: ButtonVariant;
  shape: ButtonShapePreset;
  size: ButtonSizePreset;
  iconPlacement: ButtonIconPlacement;
  fillColor: string;
  textColor: string;
  borderColor: string;
  opacity: number; // 0.5 - 1
  pressScale: number; // 0.9 - 0.99
}

export type NavLayoutStyle =
  | 'top-tabs'
  | 'bottom-bar'
  | 'rail-left'
  | 'segmented-strip'
  | 'editorial-index'
  | 'floating-dock'
  | 'minimal-text'
  | 'grid-tiles';

export type NavIndicatorStyle =
  | 'pill'
  | 'underline'
  | 'dot'
  | 'border-box'
  | 'filled-block'
  | 'side-bar';

export type NavIconStyle = 'visible' | 'active-only' | 'hidden';

export interface NavigationModule {
  sourceSystemId: string;
  layout: NavLayoutStyle;
  indicator: NavIndicatorStyle;
  bgColor: string;
  bgOpacity: number; // 0 - 1
  activeColor: string;
  activeInkColor: string;
  inactiveColor: string;
  itemSpacingPx: number; // 2 - 18
  iconStyle: NavIconStyle;
  fontScale: number; // 0.85 - 1.15
}

export type MiniClockStyle =
  | 'swiss-split'
  | 'minimal-inline'
  | 'editorial-stacked'
  | 'analog-dial'
  | 'split-flap'
  | 'mono-hud'
  | 'orbit-ring'
  | 'word-prose'
  | 'bento-quad'
  | 'brutalist-box';

export type ClockSurfaceStyle =
  | 'none'
  | 'card'
  | 'pill'
  | 'bordered'
  | 'split-band'
  | 'badge';

export interface ClockModule {
  sourceSystemId: string;
  style: MiniClockStyle;
  surface: ClockSurfaceStyle;
  align: TextAlignOption;
  font: string;
  sizePx: number; // 20 - 52
  color: string;
  accentColor: string;
  showDate: boolean;
  showSeconds: boolean;
  use24Hour: boolean;
  paddingPx: number; // 0 - 24
  radiusPx: number; // 0 - 32
}

export type WingArrangement =
  | 'vertical-deck'
  | 'bento-grid'
  | 'rail-split'
  | 'editorial-index'
  | 'console-shelf'
  | 'dense-dashboard'
  | 'floating-islands'
  | 'minimal-rows';

export type WidgetHeaderStyle = 'bar' | 'minimal' | 'floating-tag' | 'integrated' | 'hidden';

export interface WidgetModule {
  sourceSystemId: string;
  arrangement: WingArrangement;
  headerStyle: WidgetHeaderStyle;
  borderWidthPx: number; // 0 - 3
  radiusPx: number; // 0 - 34
  paddingPx: number; // 8 - 26
  gapPx: number; // 6 - 24
  bgOpacity: number; // 0.15 - 1
  shadowIntensity: number; // 0 - 1
  showCountBadge: boolean;
  showDividers: boolean;
}

export type EntranceAnim =
  | 'slide-left'
  | 'fade-scale'
  | 'rise-up'
  | 'split-reveal'
  | 'snap-instant'
  | 'spring-bounce';

export type ExitAnim = 'slide-left' | 'fade-out' | 'scale-down' | 'instant';
export type SelectionAnim = 'scale-pop' | 'ink-shift' | 'underline-sweep' | 'glow-ring' | 'press-indent';

export interface EffectsModule {
  sourceSystemId: string;
  entrance: EntranceAnim;
  exit: ExitAnim;
  selection: SelectionAnim;
  durationMs: number; // 0 - 520
  hoverLiftPx: number; // 0 - 8
  blurPx: number; // 0 - 32
  shadowIntensity: number; // 0 - 1
  surfaceOpacity: number; // 0.4 - 1
  pressScale: number; // 0.92 - 0.99
}

export type ShapePreset = 'pill' | 'soft' | 'balanced' | 'tight' | 'sharp' | 'chamfer' | 'editorial' | 'console';
export type MaxWidthMode = 'narrow' | 'standard' | 'wide' | 'full';

export interface ShapeModule {
  sourceSystemId: string;
  preset: ShapePreset;
  cardRadiusPx: number; // 0 - 34
  panelRadiusPx: number; // 0 - 36
  controlRadiusPx: number; // 0 - 999
  outerPaddingPx: number; // 12 - 36
  innerPaddingPx: number; // 8 - 24
  spacingScale: number; // 0.75 - 1.35
  maxWidth: MaxWidthMode;
  alignment: TextAlignOption;
}

export type StudioChromeLayout = 'workbench' | 'gallery-top' | 'editorial-split' | 'compact-dock';

export interface StudioConfig {
  baseSystemId: string;
  studioLayout: StudioChromeLayout;
  background: BackgroundModule;
  card: CardModule;
  typography: TypographyModule;
  button: ButtonModule;
  navigation: NavigationModule;
  clock: ClockModule;
  widget: WidgetModule;
  effects: EffectsModule;
  shape: ShapeModule;
}

export interface DesignSystem {
  id: string;
  number: number;
  name: string;
  archetype: string;
  tagline: string;
  polarity: 'dark' | 'light';
  family: 'Minimal' | 'Editorial' | 'Glass' | 'Geometric' | 'Tactile' | 'Console' | 'Technical' | 'Spatial';
  swatches: [string, string, string];
  config: StudioConfig;
}

export interface SavedStudioPreset {
  id: string;
  name: string;
  description: string;
  createdAt: number;
  updatedAt: number;
  config: StudioConfig;
}
