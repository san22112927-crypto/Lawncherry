export type FontId = string;

export enum ClockOrientation {
  HORIZONTAL = 'HORIZONTAL',
  VERTICAL_UP = 'VERTICAL_UP',
  VERTICAL_DOWN = 'VERTICAL_DOWN',
  TILTED_LEFT = 'TILTED_LEFT',
  TILTED_RIGHT = 'TILTED_RIGHT',
  STACKED = 'STACKED',
}

export const ClockOrientationMeta: Record<ClockOrientation, { displayName: string; degrees: number }> = {
  [ClockOrientation.HORIZONTAL]: { displayName: 'Horizontal', degrees: 0 },
  [ClockOrientation.VERTICAL_UP]: { displayName: 'Vertical ↑', degrees: -90 },
  [ClockOrientation.VERTICAL_DOWN]: { displayName: 'Vertical ↓', degrees: 90 },
  [ClockOrientation.TILTED_LEFT]: { displayName: 'Tilted -8°', degrees: -8 },
  [ClockOrientation.TILTED_RIGHT]: { displayName: 'Tilted +8°', degrees: 8 },
  [ClockOrientation.STACKED]: { displayName: 'Stacked Vertical', degrees: 0 },
};

export enum ClockStyle {
  // 1. Signature & Swiss Typography (14)
  TOP_LEFT_COMPACT = 'TOP_LEFT_COMPACT',
  MINIMAL_INLINE = 'MINIMAL_INLINE',
  EDITORIAL_STACKED = 'EDITORIAL_STACKED',
  MONO_TECHNICAL = 'MONO_TECHNICAL',
  SERIF_DISPLAY = 'SERIF_DISPLAY',
  SWISS_SPLIT = 'SWISS_SPLIT',
  PILL_CAPSULE = 'PILL_CAPSULE',
  DUAL_TONE_HERO = 'DUAL_TONE_HERO',
  OUTLINE_HOLLOW = 'OUTLINE_HOLLOW',
  VERTICAL_RAIL = 'VERTICAL_RAIL',
  SWISS_RAILWAY_BADGE = 'SWISS_RAILWAY_BADGE',
  OFFSET_ASYMMETRIC = 'OFFSET_ASYMMETRIC',
  ULTRA_CONDENSED_TOWER = 'ULTRA_CONDENSED_TOWER',
  GIANT_WATERMARK = 'GIANT_WATERMARK',

  // 2. Precision Analog Dials (16)
  ANALOG_MINIMAL = 'ANALOG_MINIMAL',
  ANALOG_SWISS_RAILWAY = 'ANALOG_SWISS_RAILWAY',
  ANALOG_BAUHAUS = 'ANALOG_BAUHAUS',
  ANALOG_CHRONOGRAPH = 'ANALOG_CHRONOGRAPH',
  ANALOG_DIVE_BEZEL = 'ANALOG_DIVE_BEZEL',
  ANALOG_PILOT_AVIATOR = 'ANALOG_PILOT_AVIATOR',
  ANALOG_ROMAN_CLASSIC = 'ANALOG_ROMAN_CLASSIC',
  ANALOG_SUNBURST = 'ANALOG_SUNBURST',
  ANALOG_POLAR_RING = 'ANALOG_POLAR_RING',
  ANALOG_DUAL_TIME = 'ANALOG_DUAL_TIME',
  ANALOG_SKELETON_GEAR = 'ANALOG_SKELETON_GEAR',
  ANALOG_SQUARE_TANK = 'ANALOG_SQUARE_TANK',
  ANALOG_SECTOR_DIAL = 'ANALOG_SECTOR_DIAL',
  ANALOG_DAYLIGHT_DISK = 'ANALOG_DAYLIGHT_DISK',
  ANALOG_DOT_INDEX = 'ANALOG_DOT_INDEX',
  ANALOG_NO_HANDS_ORBIT = 'ANALOG_NO_HANDS_ORBIT',

  // 3. Mechanical, Flip & Segment Hardware (14)
  SPLIT_FLAP_FLIP = 'SPLIT_FLAP_FLIP',
  NIXIE_TUBE_GLOW = 'NIXIE_TUBE_GLOW',
  SEVEN_SEGMENT_LED = 'SEVEN_SEGMENT_LED',
  FOURTEEN_SEGMENT_ALPHANUM = 'FOURTEEN_SEGMENT_ALPHANUM',
  DOT_MATRIX = 'DOT_MATRIX',
  SOLARI_BOARD = 'SOLARI_BOARD',
  EINK_INK_SLAB = 'EINK_INK_SLAB',
  CASSETTE_COUNTER = 'CASSETTE_COUNTER',
  VFD_CYAN_TUBE = 'VFD_CYAN_TUBE',
  MECHANICAL_ODOMETER = 'MECHANICAL_ODOMETER',
  BRASS_PRESSURE_GAUGE = 'BRASS_PRESSURE_GAUGE',
  TAPE_REEL_TIME = 'TAPE_REEL_TIME',
  THERMOMETER_COLUMN = 'THERMOMETER_COLUMN',
  ABACUS_BEADS = 'ABACUS_BEADS',

  // 4. Binary, Code & Telemetry HUD (14)
  FUTURISTIC_HUD = 'FUTURISTIC_HUD',
  BINARY_MATRIX_DOTS = 'BINARY_MATRIX_DOTS',
  HEXADECIMAL_TIME = 'HEXADECIMAL_TIME',
  MORSE_CODE_PULSE = 'MORSE_CODE_PULSE',
  TERMINAL_BASH_PROMPT = 'TERMINAL_BASH_PROMPT',
  JSON_OBJECT_CLOCK = 'JSON_OBJECT_CLOCK',
  RADAR_SONAR_SWEEP = 'RADAR_SONAR_SWEEP',
  OSCILLOSCOPE_WAVE = 'OSCILLOSCOPE_WAVE',
  EQUALIZER_BARS = 'EQUALIZER_BARS',
  FLIGHT_ALTIMETER = 'FLIGHT_ALTIMETER',
  F1_PIT_TELEMETRY = 'F1_PIT_TELEMETRY',
  CYBER_BRACKET_VISOR = 'CYBER_BRACKET_VISOR',
  MATRIX_DATA_STREAM = 'MATRIX_DATA_STREAM',
  UTC_ZULU_DISPATCH = 'UTC_ZULU_DISPATCH',

  // 5. Progress Arcs, Rings & Astronomy (14)
  ORBIT_RING = 'ORBIT_RING',
  CHRONO_KINETIC = 'CHRONO_KINETIC',
  SOLAR_ZENITH_ARC = 'SOLAR_ZENITH_ARC',
  LUNAR_PHASE_DIAL = 'LUNAR_PHASE_DIAL',
  DAY_PROGRESS_BAR = 'DAY_PROGRESS_BAR',
  POMODORO_RING_60 = 'POMODORO_RING_60',
  CONCENTRIC_HALO = 'CONCENTRIC_HALO',
  SPIRAL_HELIX_DIAL = 'SPIRAL_HELIX_DIAL',
  HOURGLASS_SAND_BAR = 'HOURGLASS_SAND_BAR',
  PENDULUM_SWING = 'PENDULUM_SWING',
  CONSTELLATION_NODES = 'CONSTELLATION_NODES',
  TIDAL_SINUSOID = 'TIDAL_SINUSOID',
  SUNDIAL_GNOMON = 'SUNDIAL_GNOMON',
  ECLIPSE_CORONA = 'ECLIPSE_CORONA',

  // 6. Bento, Glass & Console Blocks (14)
  GEOMETRIC_GRID = 'GEOMETRIC_GRID',
  GLASS_MORPHIC_SPLIT = 'GLASS_MORPHIC_SPLIT',
  FROSTED_BENTO_QUAD = 'FROSTED_BENTO_QUAD',
  PS5_FLOATING_PILL = 'PS5_FLOATING_PILL',
  XBOX_BLADE_COUNTER = 'XBOX_BLADE_COUNTER',
  STEAM_FPS_COUNTER = 'STEAM_FPS_COUNTER',
  METRO_LIVE_TILE_CLOCK = 'METRO_LIVE_TILE_CLOCK',
  PILL_STACK_VERTICAL = 'PILL_STACK_VERTICAL',
  CARD_STAMP_POSTAGE = 'CARD_STAMP_POSTAGE',
  NEUMORPHIC_EMBOSS = 'NEUMORPHIC_EMBOSS',
  BRUTALIST_BOX_STAMP = 'BRUTALIST_BOX_STAMP',
  MAC_MENU_BAR_TIME = 'MAC_MENU_BAR_TIME',
  DOUBLE_BORDER_FRAME = 'DOUBLE_BORDER_FRAME',
  FLOATING_RIBBON_TAG = 'FLOATING_RIBBON_TAG',

  // 7. Word, Prose & Editorial Art (14)
  WORD_CLOCK = 'WORD_CLOCK',
  WORD_MATRIX_GRID = 'WORD_MATRIX_GRID',
  POETIC_TIME_OF_DAY = 'POETIC_TIME_OF_DAY',
  FUZZY_QUARTER_PAST = 'FUZZY_QUARTER_PAST',
  ROMAN_NUMERAL_DIGITAL = 'ROMAN_NUMERAL_DIGITAL',
  JAPANESE_KANJI_TIME = 'JAPANESE_KANJI_TIME',
  BRAILLE_TACTILE_DOTS = 'BRAILLE_TACTILE_DOTS',
  NEWSPAPER_MASTHEAD = 'NEWSPAPER_MASTHEAD',
  CALLIGRAPHY_SIGNATURE = 'CALLIGRAPHY_SIGNATURE',
  TYPEWRITER_SLIP = 'TYPEWRITER_SLIP',
  CHALK_SLATE_SKETCH = 'CHALK_SLATE_SKETCH',
  EDITORIAL_BYLINE = 'EDITORIAL_BYLINE',
  ARCHITECT_DIMENSION = 'ARCHITECT_DIMENSION',
  MINIMAL_DOT_COUNT = 'MINIMAL_DOT_COUNT',

  NONE = 'NONE',
}

export interface ClockStyleMeta {
  id: ClockStyle;
  displayName: string;
  family: string;
}

export const CLOCK_STYLES: ClockStyleMeta[] = [
  { id: ClockStyle.TOP_LEFT_COMPACT, displayName: 'Corner Minimal', family: 'Swiss' },
  { id: ClockStyle.MINIMAL_INLINE, displayName: 'Clean Inline', family: 'Swiss' },
  { id: ClockStyle.EDITORIAL_STACKED, displayName: 'Stacked Bold', family: 'Editorial' },
  { id: ClockStyle.MONO_TECHNICAL, displayName: 'Technical Mono', family: 'Mono' },
  { id: ClockStyle.SERIF_DISPLAY, displayName: 'Editorial Serif', family: 'Editorial' },
  { id: ClockStyle.SWISS_SPLIT, displayName: 'Swiss Split', family: 'Swiss' },
  { id: ClockStyle.PILL_CAPSULE, displayName: 'Glass Capsule', family: 'Glass' },
  { id: ClockStyle.DUAL_TONE_HERO, displayName: 'Two-Tone Contrast', family: 'Swiss' },
  { id: ClockStyle.OUTLINE_HOLLOW, displayName: 'Hollow Outline', family: 'Swiss' },
  { id: ClockStyle.VERTICAL_RAIL, displayName: 'Vertical Margin', family: 'Swiss' },
  { id: ClockStyle.SWISS_RAILWAY_BADGE, displayName: 'Zurich Station Badge', family: 'Swiss' },
  { id: ClockStyle.OFFSET_ASYMMETRIC, displayName: 'Asymmetric Offset', family: 'Swiss' },
  { id: ClockStyle.ULTRA_CONDENSED_TOWER, displayName: 'Condensed Skyscraper', family: 'Swiss' },
  { id: ClockStyle.GIANT_WATERMARK, displayName: 'Watermark Ghost', family: 'Swiss' },

  { id: ClockStyle.ANALOG_MINIMAL, displayName: 'Analog Clean', family: 'Analog' },
  { id: ClockStyle.ANALOG_SWISS_RAILWAY, displayName: 'Swiss Railway Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_BAUHAUS, displayName: 'Bauhaus Primary Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_CHRONOGRAPH, displayName: 'Triple Sub-Dial Chrono', family: 'Analog' },
  { id: ClockStyle.ANALOG_DIVE_BEZEL, displayName: 'Dive Watch 60 Bezel', family: 'Analog' },
  { id: ClockStyle.ANALOG_PILOT_AVIATOR, displayName: 'Aviator Cockpit Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_ROMAN_CLASSIC, displayName: 'Roman Heritage Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_SUNBURST, displayName: 'Sunburst Gold Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_POLAR_RING, displayName: 'Polar 24H Ring Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_DUAL_TIME, displayName: 'Dual-Hand GMT Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_SKELETON_GEAR, displayName: 'Skeleton Frame Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_SQUARE_TANK, displayName: 'Cartier Square Tank', family: 'Analog' },
  { id: ClockStyle.ANALOG_SECTOR_DIAL, displayName: '1930s Sector Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_DAYLIGHT_DISK, displayName: 'Rotating Day/Night Disk', family: 'Analog' },
  { id: ClockStyle.ANALOG_DOT_INDEX, displayName: 'Braun Dot Index Dial', family: 'Analog' },
  { id: ClockStyle.ANALOG_NO_HANDS_ORBIT, displayName: 'Orbital Dot Hands', family: 'Analog' },

  { id: ClockStyle.SPLIT_FLAP_FLIP, displayName: 'Airport Split-Flap', family: 'Hardware' },
  { id: ClockStyle.NIXIE_TUBE_GLOW, displayName: 'Amber Nixie Tubes', family: 'Hardware' },
  { id: ClockStyle.SEVEN_SEGMENT_LED, displayName: '7-Segment LED', family: 'Hardware' },
  { id: ClockStyle.FOURTEEN_SEGMENT_ALPHANUM, displayName: '14-Segment Alphanum', family: 'Hardware' },
  { id: ClockStyle.DOT_MATRIX, displayName: 'Dot Matrix', family: 'Hardware' },
  { id: ClockStyle.SOLARI_BOARD, displayName: 'Solari Departure Board', family: 'Hardware' },
  { id: ClockStyle.EINK_INK_SLAB, displayName: 'E-Ink Sharp Slab', family: 'Hardware' },
  { id: ClockStyle.CASSETTE_COUNTER, displayName: 'Cassette Tape Counter', family: 'Hardware' },
  { id: ClockStyle.VFD_CYAN_TUBE, displayName: 'VFD Cyan Vacuum Tube', family: 'Hardware' },
  { id: ClockStyle.MECHANICAL_ODOMETER, displayName: 'Mechanical Odometer', family: 'Hardware' },
  { id: ClockStyle.BRASS_PRESSURE_GAUGE, displayName: 'Pressure Gauge Dial', family: 'Hardware' },
  { id: ClockStyle.TAPE_REEL_TIME, displayName: 'Reel-to-Reel Spools', family: 'Hardware' },
  { id: ClockStyle.THERMOMETER_COLUMN, displayName: 'Mercury Column Bars', family: 'Hardware' },
  { id: ClockStyle.ABACUS_BEADS, displayName: 'Binary Abacus Beads', family: 'Hardware' },

  { id: ClockStyle.FUTURISTIC_HUD, displayName: 'Futuristic HUD', family: 'HUD' },
  { id: ClockStyle.BINARY_MATRIX_DOTS, displayName: 'BCD Binary LED Grid', family: 'HUD' },
  { id: ClockStyle.HEXADECIMAL_TIME, displayName: 'Hexadecimal Clock', family: 'HUD' },
  { id: ClockStyle.MORSE_CODE_PULSE, displayName: 'Morse Code Signal', family: 'HUD' },
  { id: ClockStyle.TERMINAL_BASH_PROMPT, displayName: 'Terminal $ time', family: 'HUD' },
  { id: ClockStyle.JSON_OBJECT_CLOCK, displayName: 'JSON Payload Readout', family: 'HUD' },
  { id: ClockStyle.RADAR_SONAR_SWEEP, displayName: 'Sonar Radar Sweep', family: 'HUD' },
  { id: ClockStyle.OSCILLOSCOPE_WAVE, displayName: 'Sine Oscilloscope', family: 'HUD' },
  { id: ClockStyle.EQUALIZER_BARS, displayName: 'Audio EQ Time Bars', family: 'HUD' },
  { id: ClockStyle.FLIGHT_ALTIMETER, displayName: 'Flight HUD Altimeter', family: 'HUD' },
  { id: ClockStyle.F1_PIT_TELEMETRY, displayName: 'F1 Pit Wall Lap Timer', family: 'HUD' },
  { id: ClockStyle.CYBER_BRACKET_VISOR, displayName: 'Cyber Tactical Visor', family: 'HUD' },
  { id: ClockStyle.MATRIX_DATA_STREAM, displayName: 'Matrix Telemetry Rail', family: 'HUD' },
  { id: ClockStyle.UTC_ZULU_DISPATCH, displayName: 'UTC Zulu Dispatch', family: 'HUD' },

  { id: ClockStyle.ORBIT_RING, displayName: 'Orbit Arc', family: 'Orbital' },
  { id: ClockStyle.CHRONO_KINETIC, displayName: 'Kinetic Poster', family: 'Orbital' },
  { id: ClockStyle.SOLAR_ZENITH_ARC, displayName: 'Solar Horizon Arc', family: 'Orbital' },
  { id: ClockStyle.LUNAR_PHASE_DIAL, displayName: 'Lunar Phase Ring', family: 'Orbital' },
  { id: ClockStyle.DAY_PROGRESS_BAR, displayName: '24H Day Progress Bar', family: 'Orbital' },
  { id: ClockStyle.POMODORO_RING_60, displayName: '60-Minute Arc Ring', family: 'Orbital' },
  { id: ClockStyle.CONCENTRIC_HALO, displayName: 'Triple Concentric Halo', family: 'Orbital' },
  { id: ClockStyle.SPIRAL_HELIX_DIAL, displayName: 'Fibonacci Spiral Arc', family: 'Orbital' },
  { id: ClockStyle.HOURGLASS_SAND_BAR, displayName: 'Digital Hourglass Bar', family: 'Orbital' },
  { id: ClockStyle.PENDULUM_SWING, displayName: 'Kinetic Pendulum Arc', family: 'Orbital' },
  { id: ClockStyle.CONSTELLATION_NODES, displayName: 'Star Constellation', family: 'Orbital' },
  { id: ClockStyle.TIDAL_SINUSOID, displayName: 'Tidal Wave Horizon', family: 'Orbital' },
  { id: ClockStyle.SUNDIAL_GNOMON, displayName: 'Geometric Sundial', family: 'Orbital' },
  { id: ClockStyle.ECLIPSE_CORONA, displayName: 'Solar Eclipse Corona', family: 'Orbital' },

  { id: ClockStyle.GEOMETRIC_GRID, displayName: 'Bauhaus Bento Grid', family: 'Blocks' },
  { id: ClockStyle.GLASS_MORPHIC_SPLIT, displayName: 'Frosted Split Glass', family: 'Blocks' },
  { id: ClockStyle.FROSTED_BENTO_QUAD, displayName: '4-Tile Glass Bento', family: 'Blocks' },
  { id: ClockStyle.PS5_FLOATING_PILL, displayName: 'PS5 Console Bar', family: 'Console' },
  { id: ClockStyle.XBOX_BLADE_COUNTER, displayName: 'Xbox Series Blade', family: 'Console' },
  { id: ClockStyle.STEAM_FPS_COUNTER, displayName: 'Steam Deck FPS Pill', family: 'Console' },
  { id: ClockStyle.METRO_LIVE_TILE_CLOCK, displayName: 'Metro Rectangular Tile', family: 'Console' },
  { id: ClockStyle.PILL_STACK_VERTICAL, displayName: 'Stacked Dual Pills', family: 'Blocks' },
  { id: ClockStyle.CARD_STAMP_POSTAGE, displayName: 'Postage Stamp Perforated', family: 'Blocks' },
  { id: ClockStyle.NEUMORPHIC_EMBOSS, displayName: 'Soft Embossed Tile', family: 'Blocks' },
  { id: ClockStyle.BRUTALIST_BOX_STAMP, displayName: 'Brutalist Thick Frame', family: 'Blocks' },
  { id: ClockStyle.MAC_MENU_BAR_TIME, displayName: 'Desktop Status Strip', family: 'Console' },
  { id: ClockStyle.DOUBLE_BORDER_FRAME, displayName: 'Double Hairline Box', family: 'Blocks' },
  { id: ClockStyle.FLOATING_RIBBON_TAG, displayName: 'Folded Ribbon Tag', family: 'Blocks' },

  { id: ClockStyle.WORD_CLOCK, displayName: 'Word Clock', family: 'Editorial' },
  { id: ClockStyle.WORD_MATRIX_GRID, displayName: 'Illuminated Word Matrix', family: 'Editorial' },
  { id: ClockStyle.POETIC_TIME_OF_DAY, displayName: 'Poetic Daypart Prose', family: 'Editorial' },
  { id: ClockStyle.FUZZY_QUARTER_PAST, displayName: 'Quarter-Past Conversational', family: 'Editorial' },
  { id: ClockStyle.ROMAN_NUMERAL_DIGITAL, displayName: 'Roman Numerals (XII:XL)', family: 'Editorial' },
  { id: ClockStyle.JAPANESE_KANJI_TIME, displayName: 'Japanese Kanji Time', family: 'Editorial' },
  { id: ClockStyle.BRAILLE_TACTILE_DOTS, displayName: 'Braille Tactile Pattern', family: 'Editorial' },
  { id: ClockStyle.NEWSPAPER_MASTHEAD, displayName: 'Broadsheet Masthead', family: 'Editorial' },
  { id: ClockStyle.CALLIGRAPHY_SIGNATURE, displayName: 'Editorial Script Signature', family: 'Editorial' },
  { id: ClockStyle.TYPEWRITER_SLIP, displayName: 'Typewriter Paper Slip', family: 'Editorial' },
  { id: ClockStyle.CHALK_SLATE_SKETCH, displayName: 'Chalkboard Margin Note', family: 'Editorial' },
  { id: ClockStyle.EDITORIAL_BYLINE, displayName: 'Magazine Spine Vertical', family: 'Editorial' },
  { id: ClockStyle.ARCHITECT_DIMENSION, displayName: 'CAD Blueprint Dimension', family: 'Editorial' },
  { id: ClockStyle.MINIMAL_DOT_COUNT, displayName: 'Tally Dots & Numerals', family: 'Editorial' },

  { id: ClockStyle.NONE, displayName: 'No Clock', family: 'Hidden' },
];

export const CLOCK_STYLE_MAP: Record<ClockStyle, ClockStyleMeta> = Object.fromEntries(
  CLOCK_STYLES.map((c) => [c.id, c]),
) as Record<ClockStyle, ClockStyleMeta>;

export enum LauncherUiSurface {
  GLASS_UI = 'GLASS_UI',
  ALTERNATIVE_UI = 'ALTERNATIVE_UI',
}

export enum AlphabetLayout {
  STRAIGHT_VERTICAL = 'STRAIGHT_VERTICAL',
  CIRCULAR = 'CIRCULAR',
  OVAL = 'OVAL',
}

export enum AlphabetPosition {
  RIGHT = 'RIGHT',
  LEFT = 'LEFT',
}

export enum ListAlignment {
  START = 'START',
  CENTER = 'CENTER',
  END = 'END',
}

export enum ListAnimation {
  FLUID_FADE = 'FLUID_FADE',
  SLIDE_FROM_EDGE = 'SLIDE_FROM_EDGE',
  SCALE_POP = 'SCALE_POP',
  NONE = 'NONE',
}

export enum AppRowOrientation {
  ICON_START = 'ICON_START',
  ICON_END = 'ICON_END',
  ICON_TOP = 'ICON_TOP',
}

export enum AppListOrder {
  ALPHABETICAL = 'ALPHABETICAL',
  REVERSE_ALPHABETICAL = 'REVERSE_ALPHABETICAL',
  BOTTOM_UP = 'BOTTOM_UP',
}

export enum WidgetShape {
  ROUNDED = 'ROUNDED',
  PILL = 'PILL',
  SQUIRCLE = 'SQUIRCLE',
  CUT_CORNER = 'CUT_CORNER',
  CIRCLE = 'CIRCLE',
  SQUARE = 'SQUARE',
}

export enum WidgetOrientation {
  HORIZONTAL = 'HORIZONTAL',
  VERTICAL = 'VERTICAL',
  SQUARE = 'SQUARE',
}

export enum ButtonShape {
  CIRCLE = 'CIRCLE',
  SQUIRCLE = 'SQUIRCLE',
  PILL = 'PILL',
  DIAMOND = 'DIAMOND',
}

export enum VisualEffectStyle {
  NONE = 'NONE',
  GLOW = 'GLOW',
  RING = 'RING',
  FROST = 'FROST',
}

export enum FloatingActionType {
  NONE = 'NONE',
  OPEN_QUICK_PANEL = 'OPEN_QUICK_PANEL',
  LAUNCH_APP = 'LAUNCH_APP',
  TOGGLE_MUSIC = 'TOGGLE_MUSIC',
  TOGGLE_ZEN_MODE = 'TOGGLE_ZEN_MODE',
  PLAY_WELCOME_CHIME = 'PLAY_WELCOME_CHIME',
  OPEN_USAGE_BREAKER = 'OPEN_USAGE_BREAKER',
  OPEN_SYSTEM_SETTINGS = 'OPEN_SYSTEM_SETTINGS',
  OPEN_WIFI_SETTINGS = 'OPEN_WIFI_SETTINGS',
  OPEN_CUSTOMIZE = 'OPEN_CUSTOMIZE',
  REVEAL_HIDDEN_APPS = 'REVEAL_HIDDEN_APPS',
  OPEN_APP_LIST = 'OPEN_APP_LIST',
  OPEN_WIDGET_FOLDERS = 'OPEN_WIDGET_FOLDERS',
}

export const FloatingActionLabel: Record<FloatingActionType, string> = {
  [FloatingActionType.NONE]: 'Unassigned',
  [FloatingActionType.OPEN_QUICK_PANEL]: 'Open Quick-Access Panel',
  [FloatingActionType.LAUNCH_APP]: 'Launch Assigned App',
  [FloatingActionType.TOGGLE_MUSIC]: 'Play / Pause Music',
  [FloatingActionType.TOGGLE_ZEN_MODE]: 'Toggle Zen Mode',
  [FloatingActionType.PLAY_WELCOME_CHIME]: 'Play Welcome Chime',
  [FloatingActionType.OPEN_USAGE_BREAKER]: 'Open Usage Breaker',
  [FloatingActionType.OPEN_SYSTEM_SETTINGS]: 'Open System Settings',
  [FloatingActionType.OPEN_WIFI_SETTINGS]: 'Open Network Settings',
  [FloatingActionType.OPEN_CUSTOMIZE]: 'Open Customize Studio',
  [FloatingActionType.REVEAL_HIDDEN_APPS]: 'Reveal Hidden Apps',
  [FloatingActionType.OPEN_APP_LIST]: 'Open App List',
  [FloatingActionType.OPEN_WIDGET_FOLDERS]: 'Open App Folders',
};

export enum FloatingGestureSlot {
  SINGLE_TAP = 'SINGLE_TAP',
  DOUBLE_TAP = 'DOUBLE_TAP',
  TRIPLE_TAP = 'TRIPLE_TAP',
  LONG_PRESS = 'LONG_PRESS',
  SWIPE_UP = 'SWIPE_UP',
  SWIPE_DOWN = 'SWIPE_DOWN',
  SWIPE_LEFT = 'SWIPE_LEFT',
  SWIPE_RIGHT = 'SWIPE_RIGHT',
}

export const FloatingGestureSlotLabel: Record<FloatingGestureSlot, string> = {
  [FloatingGestureSlot.SINGLE_TAP]: 'Single Tap',
  [FloatingGestureSlot.DOUBLE_TAP]: 'Double Tap',
  [FloatingGestureSlot.TRIPLE_TAP]: 'Triple Tap',
  [FloatingGestureSlot.LONG_PRESS]: 'Long Press',
  [FloatingGestureSlot.SWIPE_UP]: 'Slide Up',
  [FloatingGestureSlot.SWIPE_DOWN]: 'Slide Down',
  [FloatingGestureSlot.SWIPE_LEFT]: 'Slide Left',
  [FloatingGestureSlot.SWIPE_RIGHT]: 'Slide Right',
};

export interface FloatingGestureBinding {
  actionType: FloatingActionType;
  targetPackage?: string | null;
  customLabel?: string | null;
}

export enum WallpaperSource {
  BUNDLED = 'BUNDLED',
  LIVE_CANVAS = 'LIVE_CANVAS',
  CUSTOM_IMAGE = 'CUSTOM_IMAGE',
}

export interface LiveWallpaperPresetMeta {
  id: string;
  displayName: string;
  primary: string;
  secondary: string;
  accent: string;
}

export const LIVE_WALLPAPER_PRESETS: LiveWallpaperPresetMeta[] = [
  { id: 'live_aurora', displayName: 'Aurora Silk', primary: '#090D14', secondary: '#13293D', accent: '#34D399' },
  { id: 'live_topo', displayName: 'Topography Ink', primary: '#0A0B0E', secondary: '#171A21', accent: '#E4E4E7' },
  { id: 'live_nocturne', displayName: 'Nocturne Warmth', primary: '#0F0B0A', secondary: '#281812', accent: '#F59E0B' },
  { id: 'live_orbit', displayName: 'Tidal Orbit', primary: '#090D16', secondary: '#162238', accent: '#60A5FA' },
  { id: 'live_paper', displayName: 'Swiss Daylight', primary: '#ECECE6', secondary: '#D9DDD7', accent: '#18181B' },
  { id: 'live_eclipse', displayName: 'Solar Eclipse', primary: '#050507', secondary: '#1F1426', accent: '#FB7185' },
  { id: 'live_synth', displayName: 'Synth Horizon', primary: '#0D041A', secondary: '#2A0845', accent: '#FF2A85' },
  { id: 'live_matcha', displayName: 'Wabi Matcha', primary: '#121813', secondary: '#223026', accent: '#A3E635' },
  { id: 'live_sandstone', displayName: 'Washi Sand', primary: '#F3EFE6', secondary: '#E2D9C8', accent: '#7C2D12' },
  { id: 'live_cyber', displayName: 'Cyber Matrix', primary: '#050A08', secondary: '#0D231B', accent: '#22D3EE' },
];

export interface BundledWallpaperMeta {
  id: string;
  displayName: string;
  url: string;
  defaultDepthSplit: number;
}

export const BUNDLED_WALLPAPERS: BundledWallpaperMeta[] = [
  { id: 'f1_paddock', displayName: 'F1 Paddock Stand', url: '/assets/wallpapers/default_f1_wallpaper.jpg', defaultDepthSplit: 0.36 },
  { id: 'alpine_mist', displayName: 'Alpine Mist', url: '/assets/wallpapers/img_wall_alpine_mist.jpg', defaultDepthSplit: 0.38 },
  { id: 'zen_stone', displayName: 'Zen Monolith', url: '/assets/wallpapers/img_wall_zen_stone.jpg', defaultDepthSplit: 0.42 },
  { id: 'obsidian_dunes', displayName: 'Obsidian Dunes', url: '/assets/wallpapers/img_wall_obsidian_dunes.jpg', defaultDepthSplit: 0.56 },
  { id: 'glacial_rapids', displayName: 'Glacial Rapids', url: '/assets/wallpapers/img_wall_glacial_rapids.jpg', defaultDepthSplit: 0.48 },
];

export enum WallpaperEffect {
  NONE = 'NONE',
  SNOW = 'SNOW',
  RAIN = 'RAIN',
  BUBBLES = 'BUBBLES',
  FIREFLIES = 'FIREFLIES',
}

export enum SecretGestureType {
  LETTER = 'LETTER',
  CUSTOM_PATH = 'CUSTOM_PATH',
  SWIPE_PATTERN = 'SWIPE_PATTERN',
  TWO_FINGER_TAP = 'TWO_FINGER_TAP',
}

export enum SecretGestureAction {
  REVEAL_HIDDEN_APPS = 'REVEAL_HIDDEN_APPS',
  OPEN_COLLECTION = 'OPEN_COLLECTION',
  OPEN_PRIVATE_SECTION = 'OPEN_PRIVATE_SECTION',
}

export enum WallpaperTapAction {
  NONE = 'NONE',
  OPEN_APP_LIST = 'OPEN_APP_LIST',
  TOGGLE_CLOCK = 'TOGGLE_CLOCK',
  OPEN_CUSTOMIZE = 'OPEN_CUSTOMIZE',
}

export enum NotificationPrivacyDefault {
  SHOW_PREVIEW = 'SHOW_PREVIEW',
  HIDE_SENSITIVE = 'HIDE_SENSITIVE',
  COUNT_ONLY = 'COUNT_ONLY',
}

export enum MusicPlayerMode {
  COMPACT = 'COMPACT',
  EXPANDED = 'EXPANDED',
}

export enum AppIconStyle {
  SYSTEM = 'SYSTEM',
  DOODLED = 'DOODLED',
  OUTLINE_MONO = 'OUTLINE_MONO',
  PIXEL_MONO = 'PIXEL_MONO',
  MONOCHROME_TINT = 'MONOCHROME_TINT',
  MINIMAL_CIRCLE = 'MINIMAL_CIRCLE',
  TEXT_ONLY = 'TEXT_ONLY',
}

export const AppIconStyleLabel: Record<AppIconStyle, string> = {
  [AppIconStyle.SYSTEM]: 'System Icons',
  [AppIconStyle.DOODLED]: 'Doodled Sketch',
  [AppIconStyle.OUTLINE_MONO]: 'Clean Line Art',
  [AppIconStyle.PIXEL_MONO]: 'Retro Glyph',
  [AppIconStyle.MONOCHROME_TINT]: 'Monochrome',
  [AppIconStyle.MINIMAL_CIRCLE]: 'Minimal Circle',
  [AppIconStyle.TEXT_ONLY]: 'Text Only',
};

export enum WelcomeSoundStyle {
  WARM_CHORD = 'WARM_CHORD',
  CRYSTAL_HARP = 'CRYSTAL_HARP',
  SOFT_BELL = 'SOFT_BELL',
  OFF = 'OFF',
}

export const WelcomeSoundLabel: Record<WelcomeSoundStyle, string> = {
  [WelcomeSoundStyle.WARM_CHORD]: 'Warm Ambient Chord',
  [WelcomeSoundStyle.CRYSTAL_HARP]: 'Crystal Harp',
  [WelcomeSoundStyle.SOFT_BELL]: 'Soft Rain Bell',
  [WelcomeSoundStyle.OFF]: 'Off',
};

export enum WidgetType {
  BUILTIN_CLOCK = 'BUILTIN_CLOCK',
  BUILTIN_MUSIC = 'BUILTIN_MUSIC',
  BUILTIN_CALENDAR = 'BUILTIN_CALENDAR',
  BUILTIN_NOTES = 'BUILTIN_NOTES',
  BUILTIN_SYSTEM_INFO = 'BUILTIN_SYSTEM_INFO',
  BUILTIN_WEATHER_ATMOS = 'BUILTIN_WEATHER_ATMOS',
  BUILTIN_USAGE_BREAKER = 'BUILTIN_USAGE_BREAKER',
  BUILTIN_STEP_TIMER = 'BUILTIN_STEP_TIMER',
  BUILTIN_QUICK_TOGGLES = 'BUILTIN_QUICK_TOGGLES',
  BUILTIN_QUOTES_MANTRA = 'BUILTIN_QUOTES_MANTRA',
  BUILTIN_APP_FOLDER = 'BUILTIN_APP_FOLDER',
}

export const WidgetTypeLabel: Record<WidgetType, string> = {
  [WidgetType.BUILTIN_CLOCK]: 'Digital Clock',
  [WidgetType.BUILTIN_MUSIC]: 'Now Playing',
  [WidgetType.BUILTIN_CALENDAR]: 'Day & Date',
  [WidgetType.BUILTIN_NOTES]: 'Quick Note',
  [WidgetType.BUILTIN_SYSTEM_INFO]: 'Battery & System',
  [WidgetType.BUILTIN_WEATHER_ATMOS]: 'Daylight & Phase',
  [WidgetType.BUILTIN_USAGE_BREAKER]: 'Usage Breaker & Focus',
  [WidgetType.BUILTIN_STEP_TIMER]: 'Focus Timer (25m)',
  [WidgetType.BUILTIN_QUICK_TOGGLES]: 'Quick Settings Bar',
  [WidgetType.BUILTIN_QUOTES_MANTRA]: 'Daily Intention',
  [WidgetType.BUILTIN_APP_FOLDER]: 'App Folder Widget',
};

export enum ThemeModuleType {
  UI_SURFACE = 'UI_SURFACE',
  CLOCK = 'CLOCK',
  FONT = 'FONT',
  ICONS = 'ICONS',
  WIDGET_GRID = 'WIDGET_GRID',
  ALPHABET = 'ALPHABET',
  WALLPAPER_EFFECTS = 'WALLPAPER_EFFECTS',
  FLOATING_BUTTON = 'FLOATING_BUTTON',
  MUSIC_PLAYER = 'MUSIC_PLAYER',
}

export enum WidgetPlacementArea {
  HOME_SCREEN = 'HOME_SCREEN',
  WIDGET_CLOSET = 'WIDGET_CLOSET',
}

export interface InstalledApp {
  packageName: string;
  label: string;
  category: string;
  color: string;
  glyph: string;
  customLabel?: string | null;
  isHidden?: boolean;
  isLocked?: boolean;
  isZenRestricted?: boolean;
  hideNotificationPreview?: boolean | null;
  customIconKey?: string | null;
  customIconUri?: string | null;
  customIconShape?: WidgetShape | null;
  url?: string;
}

export interface ClockSettings {
  style: ClockStyle;
  orientation: ClockOrientation;
  font: FontId;
  sizeSp: number;
  fontWeight: number;
  letterSpacingSp: number;
  alignment: ListAlignment;
  xFraction: number;
  yFraction: number;
  colorArgb: number;
  accentColorArgb: number;
  alpha: number;
  shadowEnabled: boolean;
  depthLayerEnabled: boolean;
  depthSplitRatio: number;
  showDate: boolean;
  use24Hour: boolean;
  animateSeconds: boolean;
}

export interface AppListSettings {
  iconStyle: AppIconStyle;
  iconSizeDp: number;
  iconCornerRadiusDp: number;
  textSizeSp: number;
  font: FontId;
  fontWeight: number;
  letterSpacingSp: number;
  textAlpha: number;
  rowHeightDp: number;
  spacingDp: number;
  gridColumns: number;
  showSectionHeaders: boolean;
  alignment: ListAlignment;
  rowOrientation: AppRowOrientation;
  listOrder: AppListOrder;
  backgroundAlpha: number;
  backgroundColorArgb: number;
  textColorArgb: number;
  animation: ListAnimation;
}

export interface AlphabetNavSettings {
  enabled: boolean;
  layout: AlphabetLayout;
  position: AlphabetPosition;
  letterSizeSp: number;
  fontWeight: number;
  spacingDp: number;
  font: FontId;
  colorArgb: number;
  activeColorArgb: number;
  opacity: number;
  backgroundColorArgb: number;
  backgroundAlpha: number;
  shape: ButtonShape;
  shadowEnabled: boolean;
  glowEnabled: boolean;
  animateSelection: boolean;
}

export interface FloatingButtonSettings {
  enabled: boolean;
  xFraction: number;
  yFraction: number;
  sizeDp: number;
  shape: ButtonShape;
  colorArgb: number;
  iconColorArgb: number;
  alpha: number;
  panelAlpha: number;
  shadowEnabled: boolean;
  effect: VisualEffectStyle;
  animateInteractions: boolean;
  bindings: Record<FloatingGestureSlot, FloatingGestureBinding>;
  quickShortcuts: FloatingGestureBinding[];
}

export interface WallpaperSettings {
  source: WallpaperSource;
  bundledId: string;
  livePresetId: string;
  customUri?: string | null;
  dimAlpha: number;
  effect: WallpaperEffect;
  effectSpeed: number;
  effectIntensity: number;
  effectVisibility: number;
  batterySaverMode: boolean;
}

export interface MusicPlayerSettings {
  enabled: boolean;
  alwaysShowWhenIdle: boolean;
  mode: MusicPlayerMode;
  xFraction: number;
  yFraction: number;
  widthFraction: number;
  shape: ButtonShape;
  backgroundColorArgb: number;
  backgroundAlpha: number;
  accentColorArgb: number;
  textColorArgb: number;
  font: FontId;
  effect: VisualEffectStyle;
}

export interface SecretGestureSettings {
  enabled: boolean;
  gestureType: SecretGestureType;
  action: SecretGestureAction;
  hapticFeedback: boolean;
  visualTrailFeedback: boolean;
  hasRecordedGesture: boolean;
  hasRecoveryPin: boolean;
}

export interface NotificationSettings {
  showSummariesInAppList: boolean;
  defaultPrivacy: NotificationPrivacyDefault;
  inlineReplyEnabled: boolean;
}

export interface AppLockSettings {
  enabled: boolean;
  graceTimeoutSeconds: number;
}

export interface ZenModeSettings {
  active: boolean;
  endsAtEpochMillis: number;
  defaultDurationMinutes: number;
  scheduleEnabled: boolean;
  scheduleStartHour: number;
  scheduleEndHour: number;
}

export interface UsageBreakerSettings {
  enabled: boolean;
  pauseDelaySeconds: number;
  globalBreakUntilMillis: number;
  dailyScreenGoalMinutes: number;
}

export interface AppUsageRule {
  packageName: string;
  dailyLimitMinutes: number;
  mindfulPauseEnabled: boolean;
  allowPassUntilMillis: number;
}

export interface AppUsageSummary {
  packageName: string;
  minutesUsedToday: number;
  rule?: AppUsageRule | null;
}

export interface GeneralSettings {
  onboardingCompleted: boolean;
  wallpaperTapAction: WallpaperTapAction;
  hapticFeedback: boolean;
  highContrastMode: boolean;
  welcomeSound: WelcomeSoundStyle;
  showHomeStatusChips: boolean;
}

export interface WidgetDashboardSettings {
  gridMode: boolean;
  columns: number;
  gridSpacingDp: number;
  cardCornerRadiusDp: number;
  cardAlpha: number;
  showCardBorders: boolean;
  showPageIndicator: boolean;
}

export interface LauncherSettings {
  activeThemeId: string;
  uiSurface: LauncherUiSurface;
  clock: ClockSettings;
  appList: AppListSettings;
  alphabetNav: AlphabetNavSettings;
  floatingButton: FloatingButtonSettings;
  wallpaper: WallpaperSettings;
  musicPlayer: MusicPlayerSettings;
  widgetDashboard: WidgetDashboardSettings;
  secretGesture: SecretGestureSettings;
  notifications: NotificationSettings;
  appLock: AppLockSettings;
  zenMode: ZenModeSettings;
  usageBreaker: UsageBreakerSettings;
  general: GeneralSettings;
}

export interface ModularTheme {
  id: string;
  name: string;
  description: string;
  isBuiltIn: boolean;
  category: string;
  accentColorArgb: number;
  uiSurface: LauncherUiSurface;
  clock: ClockSettings;
  appList: AppListSettings;
  widgetDashboard: WidgetDashboardSettings;
  alphabetNav: AlphabetNavSettings;
  wallpaper: WallpaperSettings;
  floatingButton: FloatingButtonSettings;
  musicPlayer: MusicPlayerSettings;
}

export interface AppFolder {
  id: number;
  name: string;
  packages: string[];
  columns: number;
  showLabels: boolean;
  accentColorArgb: number;
  bgAlpha: number;
  sortOrder: number;
  showInCloset: boolean;
  showOnHome: boolean;
}

export interface PlacedWidget {
  id: number;
  widgetType: WidgetType;
  label: string;
  xFraction: number;
  yFraction: number;
  widthFraction: number;
  heightDp: number;
  alpha: number;
  cornerRadiusDp: number;
  showCardBackground: boolean;
  stackGroupId?: string | null;
  stackOrder: number;
  linkedFolderId: number;
  showOnHome: boolean;
  leftOrder: number;
  widgetShape: WidgetShape;
  orientation: WidgetOrientation;
  placementArea: WidgetPlacementArea;
}

export interface MediaTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationMs: number;
  baseHz: number;
  accent: string;
}

export interface MediaPlaybackState {
  isActive: boolean;
  trackIndex: number;
  title: string;
  artist: string;
  album: string;
  isPlaying: boolean;
  durationMs: number;
  positionMs: number;
  outputDeviceName: string;
}

export interface AppNotificationSummary {
  packageName: string;
  senderOrTitle: string;
  previewText: string;
  messageCount: number;
  hasReplyAction: boolean;
  postTime: number;
}

export type CustomizeSectionId =
  | 'surfaces'
  | 'themes'
  | 'wallpaper'
  | 'clock'
  | 'typography'
  | 'applist'
  | 'alphabet'
  | 'floating'
  | 'folders'
  | 'widgets'
  | 'music'
  | 'usage'
  | 'secret'
  | 'notifications'
  | 'applock'
  | 'zen'
  | 'hidden'
  | 'general';
