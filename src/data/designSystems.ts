import {
  BackgroundMode,
  ButtonIconPlacement,
  ButtonShapePreset,
  ButtonSizePreset,
  ButtonVariant,
  CardLayoutStyle,
  ClockSurfaceStyle,
  DesignSystem,
  EntranceAnim,
  ExitAnim,
  MaxWidthMode,
  MiniClockStyle,
  NavIconStyle,
  NavIndicatorStyle,
  NavLayoutStyle,
  SelectionAnim,
  ShapePreset,
  StudioCategoryId,
  StudioChromeLayout,
  StudioConfig,
  TextAlignOption,
  TextCaseOption,
  WidgetHeaderStyle,
  WingArrangement,
} from '../types/studio';

interface SystemSeed {
  id: string;
  number: number;
  name: string;
  archetype: string;
  tagline: string;
  polarity: 'dark' | 'light';
  family: DesignSystem['family'];
  studioLayout: StudioChromeLayout;
  // Background
  bgMode: BackgroundMode;
  bgBase: string;
  bgSecond: string;
  bgOverlay: string;
  bgOpacity: number;
  bgBlur: number;
  bgPattern: number;
  // Card
  cardLayout: CardLayoutStyle;
  cardFill: string;
  cardElev: string;
  cardBorder: string;
  cardBorderW: number;
  cardRadius: number;
  cardElevation: number;
  cardPad: number;
  cardGap: number;
  cardOpacity: number;
  // Type
  displayFont: string;
  bodyFont: string;
  monoFont: string;
  typeScale: number;
  headWeight: number;
  bodyWeight: number;
  tracking: number;
  lineHeight: number;
  align: TextAlignOption;
  ink: string;
  muted: string;
  headCase: TextCaseOption;
  // Accent & Button
  accent: string;
  onAccent: string;
  btnVariant: ButtonVariant;
  btnShape: ButtonShapePreset;
  btnSize: ButtonSizePreset;
  btnIcon: ButtonIconPlacement;
  // Nav
  navLayout: NavLayoutStyle;
  navIndicator: NavIndicatorStyle;
  navBg: string;
  navBgOp: number;
  navIconStyle: NavIconStyle;
  navSpacing: number;
  // Clock
  clockStyle: MiniClockStyle;
  clockSurface: ClockSurfaceStyle;
  clockAlign: TextAlignOption;
  clockSize: number;
  clock24h: boolean;
  clockSec: boolean;
  clockPad: number;
  // Wing / Widget
  wing: WingArrangement;
  wHeader: WidgetHeaderStyle;
  wBorderW: number;
  wRadius: number;
  wPad: number;
  wGap: number;
  wBgOp: number;
  wDividers: boolean;
  wBadge: boolean;
  // Effects
  entrance: EntranceAnim;
  exit: ExitAnim;
  selection: SelectionAnim;
  durationMs: number;
  liftPx: number;
  blurPx: number;
  shadowInt: number;
  pressScale: number;
  // Shape
  shapePreset: ShapePreset;
  panelRadius: number;
  controlRadius: number;
  outerPad: number;
  innerPad: number;
  spacingScale: number;
  maxWidth: MaxWidthMode;
}

function buildSystem(s: SystemSeed): DesignSystem {
  const config: StudioConfig = {
    baseSystemId: s.id,
    studioLayout: s.studioLayout,
    background: {
      sourceSystemId: s.id,
      mode: s.bgMode,
      baseColor: s.bgBase,
      secondaryColor: s.bgSecond,
      overlayColor: s.bgOverlay,
      accentTint: s.accent,
      opacity: s.bgOpacity,
      blurPx: s.bgBlur,
      patternStrength: s.bgPattern,
      isLight: s.polarity === 'light',
    },
    card: {
      sourceSystemId: s.id,
      layout: s.cardLayout,
      fillColor: s.cardFill,
      elevatedColor: s.cardElev,
      borderColor: s.cardBorder,
      borderWidthPx: s.cardBorderW,
      cornerRadiusPx: s.cardRadius,
      elevation: s.cardElevation,
      paddingPx: s.cardPad,
      gapPx: s.cardGap,
      opacity: s.cardOpacity,
    },
    typography: {
      sourceSystemId: s.id,
      displayFont: s.displayFont,
      bodyFont: s.bodyFont,
      monoFont: s.monoFont,
      scale: s.typeScale,
      headingWeight: s.headWeight,
      bodyWeight: s.bodyWeight,
      letterSpacingEm: s.tracking,
      lineHeight: s.lineHeight,
      align: s.align,
      inkColor: s.ink,
      mutedColor: s.muted,
      headingCase: s.headCase,
    },
    button: {
      sourceSystemId: s.id,
      variant: s.btnVariant,
      shape: s.btnShape,
      size: s.btnSize,
      iconPlacement: s.btnIcon,
      fillColor: s.accent,
      textColor: s.onAccent,
      borderColor: s.cardBorder,
      opacity: 1,
      pressScale: s.pressScale,
    },
    navigation: {
      sourceSystemId: s.id,
      layout: s.navLayout,
      indicator: s.navIndicator,
      bgColor: s.navBg,
      bgOpacity: s.navBgOp,
      activeColor: s.accent,
      activeInkColor: s.onAccent,
      inactiveColor: s.muted,
      itemSpacingPx: s.navSpacing,
      iconStyle: s.navIconStyle,
      fontScale: 1,
    },
    clock: {
      sourceSystemId: s.id,
      style: s.clockStyle,
      surface: s.clockSurface,
      align: s.clockAlign,
      font: s.displayFont,
      sizePx: s.clockSize,
      color: s.ink,
      accentColor: s.accent,
      showDate: true,
      showSeconds: s.clockSec,
      use24Hour: s.clock24h,
      paddingPx: s.clockPad,
      radiusPx: s.cardRadius,
    },
    widget: {
      sourceSystemId: s.id,
      arrangement: s.wing,
      headerStyle: s.wHeader,
      borderWidthPx: s.wBorderW,
      radiusPx: s.wRadius,
      paddingPx: s.wPad,
      gapPx: s.wGap,
      bgOpacity: s.wBgOp,
      shadowIntensity: s.shadowInt,
      showCountBadge: s.wBadge,
      showDividers: s.wDividers,
    },
    effects: {
      sourceSystemId: s.id,
      entrance: s.entrance,
      exit: s.exit,
      selection: s.selection,
      durationMs: s.durationMs,
      hoverLiftPx: s.liftPx,
      blurPx: s.blurPx,
      shadowIntensity: s.shadowInt,
      surfaceOpacity: s.bgOpacity,
      pressScale: s.pressScale,
    },
    shape: {
      sourceSystemId: s.id,
      preset: s.shapePreset,
      cardRadiusPx: s.cardRadius,
      panelRadiusPx: s.panelRadius,
      controlRadiusPx: s.controlRadius,
      outerPaddingPx: s.outerPad,
      innerPaddingPx: s.innerPad,
      spacingScale: s.spacingScale,
      maxWidth: s.maxWidth,
      alignment: s.align,
    },
  };

  return {
    id: s.id,
    number: s.number,
    name: s.name,
    archetype: s.archetype,
    tagline: s.tagline,
    polarity: s.polarity,
    family: s.family,
    swatches: [s.bgBase, s.cardFill, s.accent],
    config,
  };
}

export const DESIGN_SYSTEMS: DesignSystem[] = [
  buildSystem({
    id: 'sys_obsidian_glass', number: 1, name: 'Obsidian Glass', archetype: 'Nocturnal Frosted Deck',
    tagline: 'Translucent obsidian panes, floating dock navigation & ember orange focal highlights.',
    polarity: 'dark', family: 'Glass', studioLayout: 'gallery-top',
    bgMode: 'glass', bgBase: '#0A0D12', bgSecond: '#141B26', bgOverlay: '#07090D', bgOpacity: 0.88, bgBlur: 24, bgPattern: 0.2,
    cardLayout: 'glass-frost', cardFill: '#171C24', cardElev: '#212936', cardBorder: 'rgba(255,255,255,0.13)', cardBorderW: 1, cardRadius: 22, cardElevation: 2, cardPad: 16, cardGap: 12, cardOpacity: 0.72,
    displayFont: 'PLUS_JAKARTA_SANS', bodyFont: 'DM_SANS', monoFont: 'JETBRAINS_MONO', typeScale: 1, headWeight: 700, bodyWeight: 400, tracking: -0.01, lineHeight: 1.45, align: 'left', ink: '#F5F6F8', muted: '#9DA5B4', headCase: 'normal',
    accent: '#FF5A14', onAccent: '#FFFFFF', btnVariant: 'filled', btnShape: 'pill', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'floating-dock', navIndicator: 'pill', navBg: '#11161E', navBgOp: 0.82, navIconStyle: 'visible', navSpacing: 6,
    clockStyle: 'swiss-split', clockSurface: 'card', clockAlign: 'left', clockSize: 34, clock24h: false, clockSec: false, clockPad: 16,
    wing: 'floating-islands', wHeader: 'minimal', wBorderW: 1, wRadius: 22, wPad: 16, wGap: 12, wBgOp: 0.68, wDividers: false, wBadge: false,
    entrance: 'fade-scale', exit: 'fade-out', selection: 'scale-pop', durationMs: 220, liftPx: 2, blurPx: 22, shadowInt: 0.45, pressScale: 0.97,
    shapePreset: 'soft', panelRadius: 28, controlRadius: 999, outerPad: 20, innerPad: 14, spacingScale: 1, maxWidth: 'standard',
  }),

  buildSystem({
    id: 'sys_swiss_daylight', number: 2, name: 'Swiss Daylight', archetype: 'Broadsheet Grid',
    tagline: 'Crisp alabaster paper, sharp hairline rules, numbered editorial index & vermilion ink.',
    polarity: 'light', family: 'Editorial', studioLayout: 'editorial-split',
    bgMode: 'editorial-rule', bgBase: '#F4F3EE', bgSecond: '#EAE8E0', bgOverlay: '#FFFFFF', bgOpacity: 0.98, bgBlur: 0, bgPattern: 0.35,
    cardLayout: 'editorial-ruled', cardFill: '#FFFFFF', cardElev: '#F1EFE9', cardBorder: '#D5D1C8', cardBorderW: 1, cardRadius: 0, cardElevation: 0, cardPad: 18, cardGap: 0, cardOpacity: 1,
    displayFont: 'PLAYFAIR_DISPLAY', bodyFont: 'DM_SANS', monoFont: 'IBM_PLEX_MONO', typeScale: 1.02, headWeight: 700, bodyWeight: 400, tracking: -0.02, lineHeight: 1.5, align: 'left', ink: '#141311', muted: '#5F5B53', headCase: 'normal',
    accent: '#D9381E', onAccent: '#FFFFFF', btnVariant: 'sharp-tab', btnShape: 'square', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'editorial-index', navIndicator: 'underline', navBg: '#F4F3EE', navBgOp: 1, navIconStyle: 'hidden', navSpacing: 14,
    clockStyle: 'editorial-stacked', clockSurface: 'split-band', clockAlign: 'left', clockSize: 38, clock24h: true, clockSec: false, clockPad: 16,
    wing: 'editorial-index', wHeader: 'integrated', wBorderW: 1, wRadius: 0, wPad: 18, wGap: 0, wBgOp: 1, wDividers: true, wBadge: false,
    entrance: 'rise-up', exit: 'fade-out', selection: 'underline-sweep', durationMs: 180, liftPx: 0, blurPx: 0, shadowInt: 0, pressScale: 0.99,
    shapePreset: 'sharp', panelRadius: 0, controlRadius: 0, outerPad: 24, innerPad: 16, spacingScale: 1.05, maxWidth: 'wide',
  }),

  buildSystem({
    id: 'sys_solari_transit', number: 3, name: 'Solari Transit', archetype: 'Departure Board',
    tagline: 'Split-flap station numerals, matte charcoal slots, tabular mono & signal amber accents.',
    polarity: 'dark', family: 'Technical', studioLayout: 'workbench',
    bgMode: 'solid', bgBase: '#111110', bgSecond: '#191916', bgOverlay: '#0A0A09', bgOpacity: 0.98, bgBlur: 0, bgPattern: 0.15,
    cardLayout: 'split-header', cardFill: '#1B1B18', cardElev: '#252520', cardBorder: '#34332C', cardBorderW: 1, cardRadius: 4, cardElevation: 1, cardPad: 14, cardGap: 8, cardOpacity: 1,
    displayFont: 'IBM_PLEX_MONO', bodyFont: 'IBM_PLEX_MONO', monoFont: 'JETBRAINS_MONO', typeScale: 0.94, headWeight: 600, bodyWeight: 400, tracking: 0.04, lineHeight: 1.4, align: 'left', ink: '#F5F0DC', muted: '#9A947E', headCase: 'upper',
    accent: '#F5A623', onAccent: '#14120B', btnVariant: 'outlined', btnShape: 'square', btnSize: 'compact', btnIcon: 'start',
    navLayout: 'segmented-strip', navIndicator: 'filled-block', navBg: '#171714', navBgOp: 1, navIconStyle: 'active-only', navSpacing: 4,
    clockStyle: 'split-flap', clockSurface: 'bordered', clockAlign: 'center', clockSize: 32, clock24h: true, clockSec: true, clockPad: 14,
    wing: 'dense-dashboard', wHeader: 'bar', wBorderW: 1, wRadius: 4, wPad: 12, wGap: 8, wBgOp: 1, wDividers: true, wBadge: true,
    entrance: 'snap-instant', exit: 'instant', selection: 'ink-shift', durationMs: 90, liftPx: 0, blurPx: 0, shadowInt: 0.1, pressScale: 0.98,
    shapePreset: 'tight', panelRadius: 6, controlRadius: 3, outerPad: 16, innerPad: 12, spacingScale: 0.9, maxWidth: 'wide',
  }),

  buildSystem({
    id: 'sys_botanical_editorial', number: 4, name: 'Botanical Editorial', archetype: 'Calm Stone Gallery',
    tagline: 'Sunlit sage-stone paper, generous whitespace, Fraunces serif display & forest moss green.',
    polarity: 'light', family: 'Minimal', studioLayout: 'editorial-split',
    bgMode: 'paper', bgBase: '#EEF1EC', bgSecond: '#E1E7DD', bgOverlay: '#F7F8F5', bgOpacity: 0.96, bgBlur: 6, bgPattern: 0.25,
    cardLayout: 'minimal-open', cardFill: '#F9FAF7', cardElev: '#EEF2EA', cardBorder: '#CFD7C9', cardBorderW: 1, cardRadius: 18, cardElevation: 0, cardPad: 20, cardGap: 16, cardOpacity: 0.92,
    displayFont: 'FRAUNCES', bodyFont: 'PLUS_JAKARTA_SANS', monoFont: 'SPACE_MONO', typeScale: 1.03, headWeight: 600, bodyWeight: 400, tracking: -0.015, lineHeight: 1.6, align: 'left', ink: '#1E2921', muted: '#5D6C60', headCase: 'normal',
    accent: '#2D6A4F', onAccent: '#F8FAF8', btnVariant: 'tonal', btnShape: 'rounded', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'minimal-text', navIndicator: 'dot', navBg: '#EEF1EC', navBgOp: 0.9, navIconStyle: 'active-only', navSpacing: 16,
    clockStyle: 'word-prose', clockSurface: 'none', clockAlign: 'left', clockSize: 28, clock24h: false, clockSec: false, clockPad: 8,
    wing: 'minimal-rows', wHeader: 'minimal', wBorderW: 0, wRadius: 16, wPad: 18, wGap: 14, wBgOp: 0.55, wDividers: true, wBadge: false,
    entrance: 'rise-up', exit: 'fade-out', selection: 'ink-shift', durationMs: 320, liftPx: 1, blurPx: 4, shadowInt: 0.06, pressScale: 0.98,
    shapePreset: 'editorial', panelRadius: 24, controlRadius: 12, outerPad: 24, innerPad: 18, spacingScale: 1.15, maxWidth: 'standard',
  }),

  buildSystem({
    id: 'sys_monolith_noir', number: 5, name: 'Monolith Noir', archetype: 'OLED Architectural',
    tagline: 'Pure zero-light black void, razor hairlines, tall condensed numerals & stark alabaster ink.',
    polarity: 'dark', family: 'Minimal', studioLayout: 'compact-dock',
    bgMode: 'solid', bgBase: '#050505', bgSecond: '#0C0C0D', bgOverlay: '#000000', bgOpacity: 1, bgBlur: 0, bgPattern: 0,
    cardLayout: 'bordered', cardFill: '#0A0A0B', cardElev: '#141416', cardBorder: '#27272A', cardBorderW: 1, cardRadius: 6, cardElevation: 0, cardPad: 16, cardGap: 10, cardOpacity: 1,
    displayFont: 'OSWALD', bodyFont: 'DM_SANS', monoFont: 'IBM_PLEX_MONO', typeScale: 1.04, headWeight: 600, bodyWeight: 400, tracking: 0.01, lineHeight: 1.4, align: 'left', ink: '#FAFAFA', muted: '#8E8E93', headCase: 'normal',
    accent: '#FFFFFF', onAccent: '#050505', btnVariant: 'outlined', btnShape: 'rounded', btnSize: 'medium', btnIcon: 'end',
    navLayout: 'top-tabs', navIndicator: 'underline', navBg: '#050505', navBgOp: 0.98, navIconStyle: 'hidden', navSpacing: 14,
    clockStyle: 'editorial-stacked', clockSurface: 'none', clockAlign: 'center', clockSize: 44, clock24h: true, clockSec: false, clockPad: 10,
    wing: 'vertical-deck', wHeader: 'minimal', wBorderW: 1, wRadius: 6, wPad: 16, wGap: 10, wBgOp: 0.95, wDividers: true, wBadge: false,
    entrance: 'fade-scale', exit: 'fade-out', selection: 'underline-sweep', durationMs: 160, liftPx: 0, blurPx: 0, shadowInt: 0, pressScale: 0.98,
    shapePreset: 'tight', panelRadius: 8, controlRadius: 6, outerPad: 20, innerPad: 14, spacingScale: 0.95, maxWidth: 'narrow',
  }),

  buildSystem({
    id: 'sys_bento_pulse', number: 6, name: 'Bento Pulse', archetype: 'Multi-Span Charcoal Bento',
    tagline: 'Rounded 28px squircle modules, energetic amber focal cards, bottom tab bar & tabular metrics.',
    polarity: 'dark', family: 'Geometric', studioLayout: 'gallery-top',
    bgMode: 'layered', bgBase: '#121417', bgSecond: '#191C21', bgOverlay: '#0E1013', bgOpacity: 0.96, bgBlur: 8, bgPattern: 0.1,
    cardLayout: 'flat-tile', cardFill: '#1C2026', cardElev: '#252A32', cardBorder: 'rgba(255,255,255,0.08)', cardBorderW: 1, cardRadius: 26, cardElevation: 1, cardPad: 18, cardGap: 14, cardOpacity: 1,
    displayFont: 'OUTFIT', bodyFont: 'PLUS_JAKARTA_SANS', monoFont: 'JETBRAINS_MONO', typeScale: 1, headWeight: 700, bodyWeight: 500, tracking: -0.015, lineHeight: 1.4, align: 'left', ink: '#F4F5F2', muted: '#9FA6B2', headCase: 'normal',
    accent: '#F7C52B', onAccent: '#14120B', btnVariant: 'filled', btnShape: 'pill', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'bottom-bar', navIndicator: 'pill', navBg: '#181C21', navBgOp: 0.96, navIconStyle: 'visible', navSpacing: 8,
    clockStyle: 'bento-quad', clockSurface: 'card', clockAlign: 'left', clockSize: 30, clock24h: false, clockSec: false, clockPad: 14,
    wing: 'bento-grid', wHeader: 'integrated', wBorderW: 1, wRadius: 26, wPad: 16, wGap: 12, wBgOp: 1, wDividers: false, wBadge: true,
    entrance: 'spring-bounce', exit: 'scale-down', selection: 'scale-pop', durationMs: 260, liftPx: 3, blurPx: 0, shadowInt: 0.25, pressScale: 0.95,
    shapePreset: 'pill', panelRadius: 30, controlRadius: 999, outerPad: 18, innerPad: 16, spacingScale: 1, maxWidth: 'standard',
  }),

  buildSystem({
    id: 'sys_brutalist_press', number: 7, name: 'Brutalist Press', archetype: 'Poster Zine',
    tagline: 'Hard ink outlines, offset solid drop shadows, warm newsprint cream & bold cobalt blue.',
    polarity: 'light', family: 'Tactile', studioLayout: 'workbench',
    bgMode: 'dot-grid', bgBase: '#FAF5E8', bgSecond: '#F0E8D4', bgOverlay: '#FAF5E8', bgOpacity: 1, bgBlur: 0, bgPattern: 0.45,
    cardLayout: 'offset-shadow', cardFill: '#FFFDF7', cardElev: '#F4ECD6', cardBorder: '#121212', cardBorderW: 2, cardRadius: 6, cardElevation: 3, cardPad: 16, cardGap: 12, cardOpacity: 1,
    displayFont: 'ARCHIVO_BLACK', bodyFont: 'DM_SANS', monoFont: 'SPACE_MONO', typeScale: 1, headWeight: 800, bodyWeight: 500, tracking: -0.01, lineHeight: 1.38, align: 'left', ink: '#121212', muted: '#4A463E', headCase: 'upper',
    accent: '#2351F5', onAccent: '#FFFFFF', btnVariant: 'brutal-offset', btnShape: 'square', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'grid-tiles', navIndicator: 'filled-block', navBg: '#FFFDF7', navBgOp: 1, navIconStyle: 'visible', navSpacing: 6,
    clockStyle: 'brutalist-box', clockSurface: 'bordered', clockAlign: 'left', clockSize: 34, clock24h: true, clockSec: false, clockPad: 14,
    wing: 'bento-grid', wHeader: 'bar', wBorderW: 2, wRadius: 6, wPad: 14, wGap: 12, wBgOp: 1, wDividers: true, wBadge: true,
    entrance: 'snap-instant', exit: 'instant', selection: 'press-indent', durationMs: 120, liftPx: 2, blurPx: 0, shadowInt: 0.85, pressScale: 0.96,
    shapePreset: 'balanced', panelRadius: 6, controlRadius: 4, outerPad: 18, innerPad: 14, spacingScale: 0.95, maxWidth: 'wide',
  }),

  buildSystem({
    id: 'sys_polar_frost', number: 8, name: 'Polar Frost', archetype: 'Airy Daylight Glass',
    tagline: 'Luminous ice-slate transparency, soft floating islands, pill buttons & crisp cerulean blue.',
    polarity: 'light', family: 'Glass', studioLayout: 'gallery-top',
    bgMode: 'gradient', bgBase: '#E9F0F6', bgSecond: '#D8E5F1', bgOverlay: '#FFFFFF', bgOpacity: 0.9, bgBlur: 22, bgPattern: 0.15,
    cardLayout: 'pill-island', cardFill: '#FFFFFF', cardElev: '#F0F5FA', cardBorder: 'rgba(15,23,42,0.1)', cardBorderW: 1, cardRadius: 24, cardElevation: 2, cardPad: 18, cardGap: 14, cardOpacity: 0.78,
    displayFont: 'MANROPE', bodyFont: 'DM_SANS', monoFont: 'IBM_PLEX_MONO', typeScale: 1, headWeight: 700, bodyWeight: 400, tracking: -0.01, lineHeight: 1.5, align: 'left', ink: '#0F172A', muted: '#52657A', headCase: 'normal',
    accent: '#0284C7', onAccent: '#FFFFFF', btnVariant: 'pill-capsule', btnShape: 'pill', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'floating-dock', navIndicator: 'pill', navBg: '#FFFFFF', navBgOp: 0.76, navIconStyle: 'visible', navSpacing: 6,
    clockStyle: 'minimal-inline', clockSurface: 'pill', clockAlign: 'center', clockSize: 30, clock24h: false, clockSec: false, clockPad: 12,
    wing: 'floating-islands', wHeader: 'minimal', wBorderW: 1, wRadius: 24, wPad: 16, wGap: 14, wBgOp: 0.76, wDividers: false, wBadge: false,
    entrance: 'fade-scale', exit: 'fade-out', selection: 'glow-ring', durationMs: 240, liftPx: 3, blurPx: 20, shadowInt: 0.25, pressScale: 0.97,
    shapePreset: 'soft', panelRadius: 28, controlRadius: 999, outerPad: 22, innerPad: 16, spacingScale: 1.05, maxWidth: 'standard',
  }),

  buildSystem({
    id: 'sys_tactical_hud', number: 9, name: 'Tactical HUD', archetype: 'Avionics Instrument',
    tagline: 'Chamfered graphite plates, wireframe hairlines, technical telemetry spacing & signal lime.',
    polarity: 'dark', family: 'Technical', studioLayout: 'workbench',
    bgMode: 'wireframe', bgBase: '#0C110F', bgSecond: '#131C18', bgOverlay: '#070A09', bgOpacity: 0.96, bgBlur: 4, bgPattern: 0.4,
    cardLayout: 'chamfer', cardFill: '#121917', cardElev: '#1A2420', cardBorder: '#2C4238', cardBorderW: 1, cardRadius: 10, cardElevation: 1, cardPad: 14, cardGap: 10, cardOpacity: 0.94,
    displayFont: 'CHAKRA_PETCH', bodyFont: 'BARLOW', monoFont: 'SHARE_TECH_MONO', typeScale: 0.96, headWeight: 700, bodyWeight: 400, tracking: 0.03, lineHeight: 1.4, align: 'left', ink: '#E6F4EC', muted: '#7FA192', headCase: 'upper',
    accent: '#9AE635', onAccent: '#0B120C', btnVariant: 'outlined', btnShape: 'chamfer', btnSize: 'compact', btnIcon: 'start',
    navLayout: 'rail-left', navIndicator: 'side-bar', navBg: '#0E1412', navBgOp: 0.96, navIconStyle: 'visible', navSpacing: 6,
    clockStyle: 'mono-hud', clockSurface: 'bordered', clockAlign: 'left', clockSize: 30, clock24h: true, clockSec: true, clockPad: 12,
    wing: 'rail-split', wHeader: 'floating-tag', wBorderW: 1, wRadius: 10, wPad: 12, wGap: 10, wBgOp: 0.9, wDividers: true, wBadge: true,
    entrance: 'split-reveal', exit: 'scale-down', selection: 'glow-ring', durationMs: 140, liftPx: 1, blurPx: 4, shadowInt: 0.35, pressScale: 0.97,
    shapePreset: 'chamfer', panelRadius: 12, controlRadius: 4, outerPad: 16, innerPad: 12, spacingScale: 0.92, maxWidth: 'full',
  }),

  buildSystem({
    id: 'sys_washi_paper', number: 10, name: 'Washi Paper', archetype: 'Minimalist Warm Print',
    tagline: 'Handcrafted ivory texture, unhurried vertical cadence, delicate clay ink & serene margins.',
    polarity: 'light', family: 'Minimal', studioLayout: 'editorial-split',
    bgMode: 'paper', bgBase: '#F6F1E7', bgSecond: '#ECE4D5', bgOverlay: '#FDFBF7', bgOpacity: 0.98, bgBlur: 0, bgPattern: 0.3,
    cardLayout: 'minimal-open', cardFill: '#FBF8F1', cardElev: '#EFE8DA', cardBorder: '#D8CEBD', cardBorderW: 1, cardRadius: 12, cardElevation: 0, cardPad: 20, cardGap: 14, cardOpacity: 0.95,
    displayFont: 'CORMORANT_GARAMOND', bodyFont: 'LORA', monoFont: 'IBM_PLEX_MONO', typeScale: 1.05, headWeight: 600, bodyWeight: 400, tracking: 0.005, lineHeight: 1.65, align: 'left', ink: '#2B241D', muted: '#75685B', headCase: 'normal',
    accent: '#8B4A2B', onAccent: '#FCF9F4', btnVariant: 'underline', btnShape: 'rounded', btnSize: 'medium', btnIcon: 'end',
    navLayout: 'minimal-text', navIndicator: 'underline', navBg: '#F6F1E7', navBgOp: 0.96, navIconStyle: 'hidden', navSpacing: 18,
    clockStyle: 'word-prose', clockSurface: 'none', clockAlign: 'left', clockSize: 30, clock24h: false, clockSec: false, clockPad: 8,
    wing: 'minimal-rows', wHeader: 'hidden', wBorderW: 0, wRadius: 10, wPad: 16, wGap: 16, wBgOp: 0.45, wDividers: true, wBadge: false,
    entrance: 'rise-up', exit: 'fade-out', selection: 'ink-shift', durationMs: 360, liftPx: 0, blurPx: 0, shadowInt: 0, pressScale: 0.99,
    shapePreset: 'editorial', panelRadius: 16, controlRadius: 8, outerPad: 26, innerPad: 18, spacingScale: 1.2, maxWidth: 'narrow',
  }),

  buildSystem({
    id: 'sys_spatial_depth', number: 11, name: 'Spatial Depth', archetype: 'Layered Perspective Deck',
    tagline: 'Deep indigo atmosphere, stacked translucent planes, centered orbital clock & lifted cards.',
    polarity: 'dark', family: 'Spatial', studioLayout: 'compact-dock',
    bgMode: 'radial-glow', bgBase: '#0C0F1D', bgSecond: '#192140', bgOverlay: '#070912', bgOpacity: 0.9, bgBlur: 28, bgPattern: 0.3,
    cardLayout: 'layered-stack', cardFill: '#181E35', cardElev: '#242D4D', cardBorder: 'rgba(165,180,252,0.18)', cardBorderW: 1, cardRadius: 28, cardElevation: 4, cardPad: 18, cardGap: 14, cardOpacity: 0.78,
    displayFont: 'SORA', bodyFont: 'PLUS_JAKARTA_SANS', monoFont: 'JETBRAINS_MONO', typeScale: 1.01, headWeight: 600, bodyWeight: 400, tracking: -0.015, lineHeight: 1.48, align: 'center', ink: '#EEF2FF', muted: '#9BA6CC', headCase: 'normal',
    accent: '#818CF8', onAccent: '#0B0E1A', btnVariant: 'tonal', btnShape: 'pill', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'floating-dock', navIndicator: 'pill', navBg: '#151A2E', navBgOp: 0.85, navIconStyle: 'visible', navSpacing: 8,
    clockStyle: 'orbit-ring', clockSurface: 'none', clockAlign: 'center', clockSize: 34, clock24h: false, clockSec: true, clockPad: 14,
    wing: 'floating-islands', wHeader: 'floating-tag', wBorderW: 1, wRadius: 28, wPad: 18, wGap: 16, wBgOp: 0.72, wDividers: false, wBadge: false,
    entrance: 'spring-bounce', exit: 'scale-down', selection: 'glow-ring', durationMs: 280, liftPx: 5, blurPx: 26, shadowInt: 0.7, pressScale: 0.96,
    shapePreset: 'pill', panelRadius: 32, controlRadius: 999, outerPad: 22, innerPad: 16, spacingScale: 1.08, maxWidth: 'standard',
  }),

  buildSystem({
    id: 'sys_velvet_dusk', number: 12, name: 'Velvet Dusk', archetype: 'Evening Serif Lounge',
    tagline: 'Deep aubergine-charcoal palette, sculpted Bodoni headings, soft rose-copper glow accents.',
    polarity: 'dark', family: 'Editorial', studioLayout: 'editorial-split',
    bgMode: 'duotone', bgBase: '#151018', bgSecond: '#261829', bgOverlay: '#0E0A10', bgOpacity: 0.95, bgBlur: 14, bgPattern: 0.2,
    cardLayout: 'floating', cardFill: '#201824', cardElev: '#2C2131', cardBorder: 'rgba(244,184,168,0.16)', cardBorderW: 1, cardRadius: 20, cardElevation: 2, cardPad: 18, cardGap: 12, cardOpacity: 0.9,
    displayFont: 'BODONI_MODA', bodyFont: 'DM_SANS', monoFont: 'IBM_PLEX_MONO', typeScale: 1.04, headWeight: 600, bodyWeight: 400, tracking: -0.005, lineHeight: 1.55, align: 'left', ink: '#F7ECEA', muted: '#B59AA3', headCase: 'normal',
    accent: '#E89B87', onAccent: '#1B0E12', btnVariant: 'filled', btnShape: 'pill', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'top-tabs', navIndicator: 'dot', navBg: '#19131D', navBgOp: 0.92, navIconStyle: 'active-only', navSpacing: 14,
    clockStyle: 'editorial-stacked', clockSurface: 'card', clockAlign: 'center', clockSize: 38, clock24h: false, clockSec: false, clockPad: 16,
    wing: 'vertical-deck', wHeader: 'minimal', wBorderW: 1, wRadius: 20, wPad: 18, wGap: 14, wBgOp: 0.88, wDividers: true, wBadge: false,
    entrance: 'rise-up', exit: 'fade-out', selection: 'scale-pop', durationMs: 290, liftPx: 2, blurPx: 12, shadowInt: 0.45, pressScale: 0.97,
    shapePreset: 'soft', panelRadius: 24, controlRadius: 999, outerPad: 22, innerPad: 16, spacingScale: 1.06, maxWidth: 'standard',
  }),

  buildSystem({
    id: 'sys_studio_workbench', number: 13, name: 'Studio Workbench', archetype: 'Desktop Inspector',
    tagline: 'Dense pro-tool ergonomics, persistent left rail, crisp 8px geometry & calm teal highlights.',
    polarity: 'dark', family: 'Technical', studioLayout: 'workbench',
    bgMode: 'layered', bgBase: '#13161A', bgSecond: '#181C22', bgOverlay: '#0F1215', bgOpacity: 0.98, bgBlur: 0, bgPattern: 0.1,
    cardLayout: 'standard', cardFill: '#1B1F26', cardElev: '#242A33', cardBorder: '#2C333E', cardBorderW: 1, cardRadius: 8, cardElevation: 1, cardPad: 14, cardGap: 8, cardOpacity: 1,
    displayFont: 'MANROPE', bodyFont: 'DM_SANS', monoFont: 'JETBRAINS_MONO', typeScale: 0.94, headWeight: 600, bodyWeight: 400, tracking: 0, lineHeight: 1.42, align: 'left', ink: '#E6EAF0', muted: '#8E99A8', headCase: 'normal',
    accent: '#2DD4BF', onAccent: '#0B1615', btnVariant: 'tonal', btnShape: 'rounded', btnSize: 'compact', btnIcon: 'start',
    navLayout: 'rail-left', navIndicator: 'side-bar', navBg: '#161A20', navBgOp: 1, navIconStyle: 'visible', navSpacing: 4,
    clockStyle: 'minimal-inline', clockSurface: 'bordered', clockAlign: 'left', clockSize: 24, clock24h: true, clockSec: true, clockPad: 10,
    wing: 'rail-split', wHeader: 'bar', wBorderW: 1, wRadius: 8, wPad: 12, wGap: 8, wBgOp: 1, wDividers: true, wBadge: true,
    entrance: 'slide-left', exit: 'slide-left', selection: 'ink-shift', durationMs: 160, liftPx: 1, blurPx: 0, shadowInt: 0.2, pressScale: 0.98,
    shapePreset: 'balanced', panelRadius: 10, controlRadius: 6, outerPad: 16, innerPad: 12, spacingScale: 0.88, maxWidth: 'full',
  }),

  buildSystem({
    id: 'sys_bauhaus_grid', number: 14, name: 'Bauhaus Grid', archetype: 'Primary Constructivist',
    tagline: 'Architectural split-tone blocks, razor square corners, bold geometric type & crimson focal bands.',
    polarity: 'light', family: 'Geometric', studioLayout: 'gallery-top',
    bgMode: 'split-tone', bgBase: '#F2EFE9', bgSecond: '#E2DDD2', bgOverlay: '#FFFFFF', bgOpacity: 1, bgBlur: 0, bgPattern: 0.25,
    cardLayout: 'notch', cardFill: '#FFFFFF', cardElev: '#F0ECE2', cardBorder: '#1A1A1A', cardBorderW: 1.5, cardRadius: 0, cardElevation: 0, cardPad: 16, cardGap: 10, cardOpacity: 1,
    displayFont: 'URBANIST', bodyFont: 'WORK_SANS', monoFont: 'IBM_PLEX_MONO', typeScale: 1, headWeight: 800, bodyWeight: 500, tracking: -0.02, lineHeight: 1.4, align: 'left', ink: '#161616', muted: '#57534E', headCase: 'upper',
    accent: '#C81E1E', onAccent: '#FFFFFF', btnVariant: 'filled', btnShape: 'square', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'segmented-strip', navIndicator: 'filled-block', navBg: '#FFFFFF', navBgOp: 1, navIconStyle: 'active-only', navSpacing: 0,
    clockStyle: 'swiss-split', clockSurface: 'split-band', clockAlign: 'left', clockSize: 36, clock24h: true, clockSec: false, clockPad: 14,
    wing: 'bento-grid', wHeader: 'bar', wBorderW: 1.5, wRadius: 0, wPad: 14, wGap: 10, wBgOp: 1, wDividers: true, wBadge: true,
    entrance: 'split-reveal', exit: 'instant', selection: 'ink-shift', durationMs: 150, liftPx: 0, blurPx: 0, shadowInt: 0, pressScale: 0.98,
    shapePreset: 'sharp', panelRadius: 0, controlRadius: 0, outerPad: 18, innerPad: 14, spacingScale: 0.96, maxWidth: 'wide',
  }),

  buildSystem({
    id: 'sys_eink_reader', number: 15, name: 'E-Ink Reader', archetype: 'High-Contrast Paper',
    tagline: 'Pure matte monochrome daylight ink, zero motion blur, crisp 1.5px outlines & instant refresh.',
    polarity: 'light', family: 'Minimal', studioLayout: 'editorial-split',
    bgMode: 'solid', bgBase: '#F7F7F5', bgSecond: '#ECECE8', bgOverlay: '#FFFFFF', bgOpacity: 1, bgBlur: 0, bgPattern: 0,
    cardLayout: 'bordered', cardFill: '#FFFFFF', cardElev: '#F0F0EC', cardBorder: '#181818', cardBorderW: 1.5, cardRadius: 4, cardElevation: 0, cardPad: 16, cardGap: 10, cardOpacity: 1,
    displayFont: 'LIBRE_BASKERVILLE', bodyFont: 'WORK_SANS', monoFont: 'IBM_PLEX_MONO', typeScale: 1, headWeight: 700, bodyWeight: 400, tracking: 0, lineHeight: 1.55, align: 'left', ink: '#111111', muted: '#444444', headCase: 'normal',
    accent: '#111111', onAccent: '#FFFFFF', btnVariant: 'outlined', btnShape: 'square', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'top-tabs', navIndicator: 'border-box', navBg: '#F7F7F5', navBgOp: 1, navIconStyle: 'hidden', navSpacing: 8,
    clockStyle: 'editorial-stacked', clockSurface: 'bordered', clockAlign: 'center', clockSize: 34, clock24h: false, clockSec: false, clockPad: 14,
    wing: 'minimal-rows', wHeader: 'integrated', wBorderW: 1.5, wRadius: 4, wPad: 14, wGap: 10, wBgOp: 1, wDividers: true, wBadge: false,
    entrance: 'snap-instant', exit: 'instant', selection: 'ink-shift', durationMs: 0, liftPx: 0, blurPx: 0, shadowInt: 0, pressScale: 1,
    shapePreset: 'sharp', panelRadius: 4, controlRadius: 2, outerPad: 20, innerPad: 14, spacingScale: 1, maxWidth: 'standard',
  }),

  buildSystem({
    id: 'sys_carbon_console', number: 16, name: 'Carbon Console', archetype: 'Living Room Shelf',
    tagline: 'Horizontal glossy-dark card shelf, wide thumb-friendly tiles, emerald pulse & smooth glide.',
    polarity: 'dark', family: 'Console', studioLayout: 'compact-dock',
    bgMode: 'gradient', bgBase: '#0C1014', bgSecond: '#142026', bgOverlay: '#07090C', bgOpacity: 0.94, bgBlur: 18, bgPattern: 0.15,
    cardLayout: 'floating', cardFill: '#161D24', cardElev: '#212C36', cardBorder: 'rgba(52,211,153,0.18)', cardBorderW: 1, cardRadius: 16, cardElevation: 3, cardPad: 18, cardGap: 14, cardOpacity: 0.9,
    displayFont: 'EXO_2', bodyFont: 'BARLOW', monoFont: 'JETBRAINS_MONO', typeScale: 1.02, headWeight: 700, bodyWeight: 500, tracking: 0.01, lineHeight: 1.4, align: 'left', ink: '#F1F7F5', muted: '#8EA7A0', headCase: 'normal',
    accent: '#34D399', onAccent: '#061A12', btnVariant: 'filled', btnShape: 'squircle', btnSize: 'large', btnIcon: 'start',
    navLayout: 'bottom-bar', navIndicator: 'filled-block', navBg: '#10161B', navBgOp: 0.92, navIconStyle: 'visible', navSpacing: 8,
    clockStyle: 'analog-dial', clockSurface: 'card', clockAlign: 'left', clockSize: 32, clock24h: false, clockSec: true, clockPad: 14,
    wing: 'console-shelf', wHeader: 'floating-tag', wBorderW: 1, wRadius: 16, wPad: 16, wGap: 14, wBgOp: 0.9, wDividers: false, wBadge: true,
    entrance: 'slide-left', exit: 'slide-left', selection: 'glow-ring', durationMs: 210, liftPx: 4, blurPx: 14, shadowInt: 0.55, pressScale: 0.96,
    shapePreset: 'console', panelRadius: 20, controlRadius: 12, outerPad: 20, innerPad: 16, spacingScale: 1.05, maxWidth: 'full',
  }),

  buildSystem({
    id: 'sys_terracotta_arch', number: 17, name: 'Terracotta Arch', archetype: 'Mediterranean Sunlit',
    tagline: 'Warm limestone sand, high-radius arched cards, sculptural serif display & burnt sienna ink.',
    polarity: 'light', family: 'Tactile', studioLayout: 'editorial-split',
    bgMode: 'duotone', bgBase: '#F3EAE0', bgSecond: '#E6D5C3', bgOverlay: '#FBF6F0', bgOpacity: 0.98, bgBlur: 4, bgPattern: 0.2,
    cardLayout: 'pill-island', cardFill: '#FBF5EE', cardElev: '#F0E3D5', cardBorder: '#D9C3AE', cardBorderW: 1, cardRadius: 30, cardElevation: 1, cardPad: 20, cardGap: 14, cardOpacity: 0.96,
    displayFont: 'DM_SERIF_DISPLAY', bodyFont: 'PLUS_JAKARTA_SANS', monoFont: 'SPACE_MONO', typeScale: 1.04, headWeight: 400, bodyWeight: 400, tracking: -0.01, lineHeight: 1.55, align: 'center', ink: '#2F1F16', muted: '#7A5F4E', headCase: 'normal',
    accent: '#B55233', onAccent: '#FFF8F2', btnVariant: 'filled', btnShape: 'pill', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'segmented-strip', navIndicator: 'pill', navBg: '#EFE2D3', navBgOp: 0.95, navIconStyle: 'active-only', navSpacing: 6,
    clockStyle: 'analog-dial', clockSurface: 'pill', clockAlign: 'center', clockSize: 34, clock24h: false, clockSec: false, clockPad: 16,
    wing: 'floating-islands', wHeader: 'minimal', wBorderW: 1, wRadius: 30, wPad: 18, wGap: 14, wBgOp: 0.92, wDividers: false, wBadge: false,
    entrance: 'rise-up', exit: 'fade-out', selection: 'scale-pop', durationMs: 280, liftPx: 2, blurPx: 4, shadowInt: 0.2, pressScale: 0.97,
    shapePreset: 'pill', panelRadius: 34, controlRadius: 999, outerPad: 22, innerPad: 16, spacingScale: 1.12, maxWidth: 'standard',
  }),

  buildSystem({
    id: 'sys_amber_terminal', number: 18, name: 'Amber Terminal', archetype: 'Phosphor Workstation',
    tagline: 'Subtle horizontal scanlines, warm phosphor amber text, monospace grids & crisp keycaps.',
    polarity: 'dark', family: 'Technical', studioLayout: 'workbench',
    bgMode: 'scanline', bgBase: '#120E08', bgSecond: '#1B140A', bgOverlay: '#0A0704', bgOpacity: 0.99, bgBlur: 0, bgPattern: 0.5,
    cardLayout: 'bordered', cardFill: '#17120A', cardElev: '#221A0E', cardBorder: '#4A3619', cardBorderW: 1, cardRadius: 2, cardElevation: 0, cardPad: 14, cardGap: 8, cardOpacity: 1,
    displayFont: 'IBM_PLEX_MONO', bodyFont: 'IBM_PLEX_MONO', monoFont: 'SHARE_TECH_MONO', typeScale: 0.93, headWeight: 600, bodyWeight: 400, tracking: 0.03, lineHeight: 1.45, align: 'left', ink: '#FFCC66', muted: '#9F7A38', headCase: 'upper',
    accent: '#FFB000', onAccent: '#140E05', btnVariant: 'outlined', btnShape: 'square', btnSize: 'compact', btnIcon: 'start',
    navLayout: 'top-tabs', navIndicator: 'border-box', navBg: '#120E08', navBgOp: 1, navIconStyle: 'hidden', navSpacing: 6,
    clockStyle: 'mono-hud', clockSurface: 'bordered', clockAlign: 'left', clockSize: 28, clock24h: true, clockSec: true, clockPad: 12,
    wing: 'dense-dashboard', wHeader: 'bar', wBorderW: 1, wRadius: 2, wPad: 12, wGap: 8, wBgOp: 1, wDividers: true, wBadge: true,
    entrance: 'snap-instant', exit: 'instant', selection: 'ink-shift', durationMs: 80, liftPx: 0, blurPx: 0, shadowInt: 0, pressScale: 0.99,
    shapePreset: 'sharp', panelRadius: 2, controlRadius: 2, outerPad: 16, innerPad: 12, spacingScale: 0.9, maxWidth: 'full',
  }),

  buildSystem({
    id: 'sys_graphite_minimal', number: 19, name: 'Graphite Minimal', archetype: 'Quiet Monochrome Studio',
    tagline: 'Whisper-quiet slate layers, borderless tonal contrast, restrained silver accents & calm spacing.',
    polarity: 'dark', family: 'Minimal', studioLayout: 'gallery-top',
    bgMode: 'solid', bgBase: '#151618', bgSecond: '#1B1C20', bgOverlay: '#111214', bgOpacity: 0.98, bgBlur: 12, bgPattern: 0,
    cardLayout: 'minimal-open', cardFill: '#1D1F23', cardElev: '#25282D', cardBorder: 'rgba(255,255,255,0.07)', cardBorderW: 1, cardRadius: 14, cardElevation: 0, cardPad: 18, cardGap: 12, cardOpacity: 0.96,
    displayFont: 'DM_SANS', bodyFont: 'DM_SANS', monoFont: 'IBM_PLEX_MONO', typeScale: 0.98, headWeight: 600, bodyWeight: 400, tracking: -0.01, lineHeight: 1.5, align: 'left', ink: '#ECEEF1', muted: '#8E949E', headCase: 'normal',
    accent: '#D4DAE3', onAccent: '#141518', btnVariant: 'tonal', btnShape: 'rounded', btnSize: 'medium', btnIcon: 'start',
    navLayout: 'minimal-text', navIndicator: 'dot', navBg: '#151618', navBgOp: 0.95, navIconStyle: 'active-only', navSpacing: 16,
    clockStyle: 'minimal-inline', clockSurface: 'none', clockAlign: 'left', clockSize: 30, clock24h: true, clockSec: false, clockPad: 8,
    wing: 'minimal-rows', wHeader: 'minimal', wBorderW: 0, wRadius: 14, wPad: 16, wGap: 10, wBgOp: 0.65, wDividers: true, wBadge: false,
    entrance: 'fade-scale', exit: 'fade-out', selection: 'ink-shift', durationMs: 200, liftPx: 1, blurPx: 10, shadowInt: 0.08, pressScale: 0.98,
    shapePreset: 'balanced', panelRadius: 18, controlRadius: 10, outerPad: 22, innerPad: 16, spacingScale: 1.04, maxWidth: 'standard',
  }),

  buildSystem({
    id: 'sys_kinetic_poster', number: 20, name: 'Kinetic Poster', archetype: 'Editorial Impact',
    tagline: 'Oversized display rhythm, stark matte black surfaces, electric chartreuse CTAs & spring motion.',
    polarity: 'dark', family: 'Spatial', studioLayout: 'compact-dock',
    bgMode: 'split-tone', bgBase: '#0B0C0B', bgSecond: '#141612', bgOverlay: '#060706', bgOpacity: 0.98, bgBlur: 10, bgPattern: 0.2,
    cardLayout: 'notch', cardFill: '#141614', cardElev: '#1E221D', cardBorder: '#2C3328', cardBorderW: 1, cardRadius: 16, cardElevation: 2, cardPad: 18, cardGap: 12, cardOpacity: 0.98,
    displayFont: 'SYNE', bodyFont: 'PLUS_JAKARTA_SANS', monoFont: 'JETBRAINS_MONO', typeScale: 1.06, headWeight: 700, bodyWeight: 500, tracking: -0.025, lineHeight: 1.32, align: 'left', ink: '#F7FAF3', muted: '#99A391', headCase: 'normal',
    accent: '#C5F135', onAccent: '#0D1008', btnVariant: 'filled', btnShape: 'squircle', btnSize: 'large', btnIcon: 'end',
    navLayout: 'floating-dock', navIndicator: 'filled-block', navBg: '#121411', navBgOp: 0.94, navIconStyle: 'visible', navSpacing: 6,
    clockStyle: 'swiss-split', clockSurface: 'card', clockAlign: 'left', clockSize: 42, clock24h: true, clockSec: false, clockPad: 16,
    wing: 'console-shelf', wHeader: 'integrated', wBorderW: 1, wRadius: 16, wPad: 16, wGap: 12, wBgOp: 0.96, wDividers: false, wBadge: true,
    entrance: 'spring-bounce', exit: 'scale-down', selection: 'scale-pop', durationMs: 300, liftPx: 5, blurPx: 8, shadowInt: 0.5, pressScale: 0.93,
    shapePreset: 'console', panelRadius: 22, controlRadius: 14, outerPad: 20, innerPad: 16, spacingScale: 1.06, maxWidth: 'wide',
  }),
];

export const DEFAULT_STUDIO_CONFIG: StudioConfig = structuredClone(DESIGN_SYSTEMS[0].config);

export function getDesignSystemById(id: string): DesignSystem {
  return DESIGN_SYSTEMS.find((d) => d.id === id) ?? DESIGN_SYSTEMS[0];
}

export function mixModuleFromSystem(
  current: StudioConfig,
  category: StudioCategoryId,
  sourceSystem: DesignSystem,
): StudioConfig {
  const src = sourceSystem.config;
  switch (category) {
    case 'background':
      return { ...current, background: structuredClone(src.background) };
    case 'card':
      return { ...current, card: structuredClone(src.card) };
    case 'typography':
      return { ...current, typography: structuredClone(src.typography) };
    case 'button':
      return { ...current, button: structuredClone(src.button) };
    case 'navigation':
      return { ...current, navigation: structuredClone(src.navigation) };
    case 'clock':
      return { ...current, clock: structuredClone(src.clock) };
    case 'widget':
      return { ...current, widget: structuredClone(src.widget) };
    case 'effects':
      return { ...current, effects: structuredClone(src.effects) };
    case 'shape':
      return { ...current, shape: structuredClone(src.shape) };
  }
}

export function resetModuleToBase(current: StudioConfig, category: StudioCategoryId): StudioConfig {
  const base = getDesignSystemById(current.baseSystemId);
  return mixModuleFromSystem(current, category, base);
}

export function sanitizeStudioConfig(raw: Partial<StudioConfig> | null | undefined): StudioConfig {
  const fallback = getDesignSystemById(raw?.baseSystemId ?? DESIGN_SYSTEMS[0].id).config;
  if (!raw) return structuredClone(fallback);
  return {
    baseSystemId: raw.baseSystemId ?? fallback.baseSystemId,
    studioLayout: raw.studioLayout ?? fallback.studioLayout,
    background: { ...fallback.background, ...(raw.background ?? {}) },
    card: { ...fallback.card, ...(raw.card ?? {}) },
    typography: { ...fallback.typography, ...(raw.typography ?? {}) },
    button: { ...fallback.button, ...(raw.button ?? {}) },
    navigation: { ...fallback.navigation, ...(raw.navigation ?? {}) },
    clock: { ...fallback.clock, ...(raw.clock ?? {}) },
    widget: { ...fallback.widget, ...(raw.widget ?? {}) },
    effects: { ...fallback.effects, ...(raw.effects ?? {}) },
    shape: { ...fallback.shape, ...(raw.shape ?? {}) },
  };
}

export const CURATED_STUDIO_FONTS: Array<{ id: string; label: string; group: string }> = [
  { id: 'PLUS_JAKARTA_SANS', label: 'Plus Jakarta Sans', group: 'Sans' },
  { id: 'DM_SANS', label: 'DM Sans', group: 'Sans' },
  { id: 'MANROPE', label: 'Manrope', group: 'Sans' },
  { id: 'OUTFIT', label: 'Outfit', group: 'Sans' },
  { id: 'SORA', label: 'Sora', group: 'Sans' },
  { id: 'URBANIST', label: 'Urbanist', group: 'Sans' },
  { id: 'WORK_SANS', label: 'Work Sans', group: 'Sans' },
  { id: 'BARLOW', label: 'Barlow', group: 'Sans' },
  { id: 'PLAYFAIR_DISPLAY', label: 'Playfair Display', group: 'Serif' },
  { id: 'FRAUNCES', label: 'Fraunces', group: 'Serif' },
  { id: 'CORMORANT_GARAMOND', label: 'Cormorant Garamond', group: 'Serif' },
  { id: 'BODONI_MODA', label: 'Bodoni Moda', group: 'Serif' },
  { id: 'DM_SERIF_DISPLAY', label: 'DM Serif Display', group: 'Serif' },
  { id: 'LIBRE_BASKERVILLE', label: 'Libre Baskerville', group: 'Serif' },
  { id: 'LORA', label: 'Lora', group: 'Serif' },
  { id: 'SYNE', label: 'Syne', group: 'Display' },
  { id: 'ARCHIVO_BLACK', label: 'Archivo Black', group: 'Display' },
  { id: 'OSWALD', label: 'Oswald', group: 'Display' },
  { id: 'CHAKRA_PETCH', label: 'Chakra Petch', group: 'Display' },
  { id: 'EXO_2', label: 'Exo 2', group: 'Display' },
  { id: 'IBM_PLEX_MONO', label: 'IBM Plex Mono', group: 'Mono' },
  { id: 'JETBRAINS_MONO', label: 'JetBrains Mono', group: 'Mono' },
  { id: 'SPACE_MONO', label: 'Space Mono', group: 'Mono' },
  { id: 'SHARE_TECH_MONO', label: 'Share Tech Mono', group: 'Mono' },
];

export const CURATED_ACCENT_SWATCHES = [
  '#FF5A14',
  '#F7C52B',
  '#C5F135',
  '#34D399',
  '#2DD4BF',
  '#0284C7',
  '#2351F5',
  '#818CF8',
  '#E89B87',
  '#D9381E',
  '#B55233',
  '#2D6A4F',
  '#8B4A2B',
  '#FFB000',
  '#FFFFFF',
  '#111111',
];

export function countMixedModules(config: StudioConfig): number {
  const base = config.baseSystemId;
  const mods = [
    config.background,
    config.card,
    config.typography,
    config.button,
    config.navigation,
    config.clock,
    config.widget,
    config.effects,
    config.shape,
  ];
  return mods.filter((m) => m.sourceSystemId !== base).length;
}
