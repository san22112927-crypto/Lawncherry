package com.example.ui.studio

/**
 * 20 genuinely distinct visual design systems built purely as modular configurations
 * of the 9 independent studio categories (zero duplicated screen implementations).
 */
object StudioDesignSystems {

  private fun system(
    id: String,
    number: Int,
    name: String,
    archetype: String,
    tagline: String,
    family: String,
    isLight: Boolean,
    bgMode: StudioBgMode,
    bgBase: Long,
    bgSec: Long,
    cardLayout: StudioCardLayout,
    cardFill: Long,
    cardElev: Long,
    cardBorder: Long,
    borderW: Float,
    cardRadius: Float,
    accent: Long,
    onAccent: Long,
    ink: Long,
    muted: Long,
    displayFont: String,
    bodyFont: String,
    upper: Boolean,
    btnVariant: StudioButtonVariant,
    btnRadius: Float,
    navLayout: StudioNavLayout,
    clockStyle: StudioClockStyle,
    wing: StudioWingArrangement,
    entrance: StudioEntranceAnim,
    durationMs: Int,
    outerPad: Float = 16f,
    dividers: Boolean = false,
  ): StudioDesignSystem = StudioDesignSystem(
    id = id,
    number = number,
    name = name,
    archetype = archetype,
    tagline = tagline,
    family = family,
    isLight = isLight,
    config = ModularStudioConfig(
      baseSystemId = id,
      background = StudioBackgroundModule(id, bgMode, bgBase, bgSec, accent, if (bgMode == StudioBgMode.GLASS) 0.90f else 0.98f, isLight),
      card = StudioCardModule(id, cardLayout, cardFill, cardElev, cardBorder, borderW, cardRadius, 16f, 12f, if (cardLayout == StudioCardLayout.GLASS_FROST) 0.80f else 0.96f),
      typography = StudioTypographyModule(id, displayFont, bodyFont, 1f, if (isLight) 700 else 600, ink, muted, upper),
      button = StudioButtonModule(id, btnVariant, btnRadius, accent, onAccent, 1f),
      navigation = StudioNavigationModule(id, navLayout, bgSec, 0.92f, accent, onAccent, muted, 6f),
      clock = StudioClockModule(id, clockStyle, 32f, ink, accent, true, false, false),
      widget = StudioWidgetModule(id, wing, cardRadius, borderW, 14f, 12f, 0.88f, dividers),
      effects = StudioEffectsModule(id, entrance, durationMs, if (isLight) 0.14f else 0.40f),
      shape = StudioShapeModule(id, cardRadius, btnRadius, outerPad, 1f),
    ),
  )

  val All: List<StudioDesignSystem> = listOf(
    system("sys_obsidian_glass", 1, "Obsidian Glass", "Nocturnal Frosted Deck", "Translucent obsidian panes, floating dock nav & ember orange focal highlights.", "Glass", false, StudioBgMode.GLASS, 0xFF0A0D12, 0xFF141B26, StudioCardLayout.GLASS_FROST, 0xFF171C24, 0xFF212936, 0x24FFFFFF, 1f, 22f, 0xFFFF5A14, 0xFFFFFFFF, 0xFFF5F6F8, 0xFF9DA5B4, "PLUS_JAKARTA_SANS", "DM_SANS", false, StudioButtonVariant.FILLED, 999f, StudioNavLayout.FLOATING_DOCK, StudioClockStyle.SWISS_SPLIT, StudioWingArrangement.FLOATING_ISLANDS, StudioEntranceAnim.FADE_SCALE, 200),
    system("sys_swiss_daylight", 2, "Swiss Daylight", "Broadsheet Grid", "Crisp alabaster paper, sharp hairline rules, numbered editorial index & vermilion ink.", "Editorial", true, StudioBgMode.PAPER, 0xFFF4F3EE, 0xFFEAE8E0, StudioCardLayout.EDITORIAL_RULED, 0xFFFFFFFF, 0xFFF1EFE9, 0xFFD5D1C8, 1f, 0f, 0xFFD9381E, 0xFFFFFFFF, 0xFF141311, 0xFF5F5B53, "PLAYFAIR_DISPLAY", "DM_SANS", false, StudioButtonVariant.SHARP_TAB, 0f, StudioNavLayout.EDITORIAL_INDEX, StudioClockStyle.EDITORIAL_STACKED, StudioWingArrangement.EDITORIAL_INDEX, StudioEntranceAnim.RISE_UP, 180, 20f, true),
    system("sys_solari_transit", 3, "Solari Transit", "Departure Board", "Split-flap station numerals, matte charcoal slots, tabular mono & signal amber accents.", "Technical", false, StudioBgMode.SOLID, 0xFF111110, 0xFF191916, StudioCardLayout.STANDARD, 0xFF1B1B18, 0xFF252520, 0xFF34332C, 1f, 4f, 0xFFF5A623, 0xFF14120B, 0xFFF5F0DC, 0xFF9A947E, "IBM_PLEX_MONO", "IBM_PLEX_MONO", true, StudioButtonVariant.OUTLINED, 2f, StudioNavLayout.SEGMENTED_STRIP, StudioClockStyle.SPLIT_FLAP, StudioWingArrangement.DENSE_DASHBOARD, StudioEntranceAnim.SNAP_INSTANT, 90, 14f, true),
    system("sys_botanical_editorial", 4, "Botanical Editorial", "Calm Stone Gallery", "Sunlit sage-stone paper, generous whitespace, Fraunces serif display & forest green.", "Minimal", true, StudioBgMode.PAPER, 0xFFEEF1EC, 0xFFE1E7DD, StudioCardLayout.MINIMAL_OPEN, 0xFFF9FAF7, 0xFFEEF2EA, 0xFFCFD7C9, 1f, 18f, 0xFF2D6A4F, 0xFFF8FAF8, 0xFF1E2921, 0xFF5D6C60, "FRAUNCES", "PLUS_JAKARTA_SANS", false, StudioButtonVariant.TONAL, 12f, StudioNavLayout.MINIMAL_TEXT, StudioClockStyle.WORD_PROSE, StudioWingArrangement.MINIMAL_ROWS, StudioEntranceAnim.RISE_UP, 260, 22f, true),
    system("sys_monolith_noir", 5, "Monolith Noir", "OLED Architectural", "Pure zero-light black void, razor hairlines, tall condensed numerals & stark white ink.", "Minimal", false, StudioBgMode.SOLID, 0xFF050505, 0xFF0C0C0D, StudioCardLayout.BORDERED, 0xFF0A0A0B, 0xFF141416, 0xFF27272A, 1f, 6f, 0xFFFFFFFF, 0xFF050505, 0xFFFAFAFA, 0xFF8E8E93, "OSWALD", "DM_SANS", false, StudioButtonVariant.OUTLINED, 6f, StudioNavLayout.TOP_TABS, StudioClockStyle.EDITORIAL_STACKED, StudioWingArrangement.VERTICAL_DECK, StudioEntranceAnim.FADE_SCALE, 150, 18f, true),
    system("sys_bento_pulse", 6, "Bento Pulse", "Multi-Span Charcoal Bento", "Rounded 26dp squircle modules, energetic amber focal cards & bottom tab bar.", "Geometric", false, StudioBgMode.LAYERED, 0xFF121417, 0xFF191C21, StudioCardLayout.FLAT_TILE, 0xFF1C2026, 0xFF252A32, 0x16FFFFFF, 1f, 26f, 0xFFF7C52B, 0xFF14120B, 0xFFF4F5F2, 0xFF9FA6B2, "OUTFIT", "PLUS_JAKARTA_SANS", false, StudioButtonVariant.FILLED, 999f, StudioNavLayout.BOTTOM_BAR, StudioClockStyle.BENTO_QUAD, StudioWingArrangement.BENTO_GRID, StudioEntranceAnim.SPRING_BOUNCE, 220),
    system("sys_brutalist_press", 7, "Brutalist Press", "Poster Zine", "Hard ink outlines, offset shadows, warm newsprint cream & bold cobalt blue.", "Tactile", true, StudioBgMode.DOT_GRID, 0xFFFAF5E8, 0xFFF0E8D4, StudioCardLayout.OFFSET_SHADOW, 0xFFFFFDF7, 0xFFF4ECD6, 0xFF121212, 2f, 6f, 0xFF2351F5, 0xFFFFFFFF, 0xFF121212, 0xFF4A463E, "ARCHIVO_BLACK", "DM_SANS", true, StudioButtonVariant.BRUTAL_OFFSET, 4f, StudioNavLayout.GRID_TILES, StudioClockStyle.BRUTALIST_BOX, StudioWingArrangement.BENTO_GRID, StudioEntranceAnim.SNAP_INSTANT, 110, 16f, true),
    system("sys_polar_frost", 8, "Polar Frost", "Airy Daylight Glass", "Luminous ice-slate transparency, soft floating islands & crisp cerulean blue.", "Glass", true, StudioBgMode.GRADIENT, 0xFFE9F0F6, 0xFFD8E5F1, StudioCardLayout.PILL_ISLAND, 0xFFFFFFFF, 0xFFF0F5FA, 0x1A0F172A, 1f, 24f, 0xFF0284C7, 0xFFFFFFFF, 0xFF0F172A, 0xFF52657A, "MANROPE", "DM_SANS", false, StudioButtonVariant.PILL_CAPSULE, 999f, StudioNavLayout.FLOATING_DOCK, StudioClockStyle.MINIMAL_INLINE, StudioWingArrangement.FLOATING_ISLANDS, StudioEntranceAnim.FADE_SCALE, 200),
    system("sys_tactical_hud", 9, "Tactical HUD", "Avionics Instrument", "Chamfered graphite plates, wireframe hairlines, telemetry spacing & signal lime.", "Technical", false, StudioBgMode.WIREFRAME, 0xFF0C110F, 0xFF131C18, StudioCardLayout.CHAMFER, 0xFF121917, 0xFF1A2420, 0xFF2C4238, 1f, 10f, 0xFF9AE635, 0xFF0B120C, 0xFFE6F4EC, 0xFF7FA192, "CHAKRA_PETCH", "BARLOW", true, StudioButtonVariant.OUTLINED, 4f, StudioNavLayout.RAIL_LEFT, StudioClockStyle.MONO_HUD, StudioWingArrangement.RAIL_SPLIT, StudioEntranceAnim.SLIDE_LEFT, 140, 14f, true),
    system("sys_washi_paper", 10, "Washi Paper", "Minimalist Warm Print", "Handcrafted ivory texture, unhurried vertical cadence, clay ink & serene margins.", "Minimal", true, StudioBgMode.PAPER, 0xFFF6F1E7, 0xFFECE4D5, StudioCardLayout.MINIMAL_OPEN, 0xFFFBF8F1, 0xFFEFE8DA, 0xFFD8CEBD, 1f, 12f, 0xFF8B4A2B, 0xFFFCF9F4, 0xFF2B241D, 0xFF75685B, "CORMORANT_GARAMOND", "LORA", false, StudioButtonVariant.UNDERLINE, 8f, StudioNavLayout.MINIMAL_TEXT, StudioClockStyle.WORD_PROSE, StudioWingArrangement.MINIMAL_ROWS, StudioEntranceAnim.RISE_UP, 280, 22f, true),
    system("sys_spatial_depth", 11, "Spatial Depth", "Layered Perspective Deck", "Deep indigo atmosphere, stacked translucent planes, orbital clock & lifted cards.", "Spatial", false, StudioBgMode.RADIAL_GLOW, 0xFF0C0F1D, 0xFF192140, StudioCardLayout.FLOATING, 0xFF181E35, 0xFF242D4D, 0x2EA5B4FC, 1f, 28f, 0xFF818CF8, 0xFF0B0E1A, 0xFFEEF2FF, 0xFF9BA6CC, "SORA", "PLUS_JAKARTA_SANS", false, StudioButtonVariant.TONAL, 999f, StudioNavLayout.FLOATING_DOCK, StudioClockStyle.ORBIT_RING, StudioWingArrangement.FLOATING_ISLANDS, StudioEntranceAnim.SPRING_BOUNCE, 240),
    system("sys_velvet_dusk", 12, "Velvet Dusk", "Evening Serif Lounge", "Deep aubergine-charcoal palette, sculpted Bodoni headings & rose-copper glow.", "Editorial", false, StudioBgMode.DUOTONE, 0xFF151018, 0xFF261829, StudioCardLayout.FLOATING, 0xFF201824, 0xFF2C2131, 0x2AF4B8A8, 1f, 20f, 0xFFE89B87, 0xFF1B0E12, 0xFFF7ECEA, 0xFFB59AA3, "BODONI_MODA", "DM_SANS", false, StudioButtonVariant.FILLED, 999f, StudioNavLayout.TOP_TABS, StudioClockStyle.EDITORIAL_STACKED, StudioWingArrangement.VERTICAL_DECK, StudioEntranceAnim.RISE_UP, 240, 20f, true),
    system("sys_studio_workbench", 13, "Studio Workbench", "Desktop Inspector", "Dense pro-tool ergonomics, persistent left rail, crisp 8dp geometry & calm teal.", "Technical", false, StudioBgMode.LAYERED, 0xFF13161A, 0xFF181C22, StudioCardLayout.STANDARD, 0xFF1B1F26, 0xFF242A33, 0xFF2C333E, 1f, 8f, 0xFF2DD4BF, 0xFF0B1615, 0xFFE6EAF0, 0xFF8E99A8, "MANROPE", "DM_SANS", false, StudioButtonVariant.TONAL, 6f, StudioNavLayout.RAIL_LEFT, StudioClockStyle.MINIMAL_INLINE, StudioWingArrangement.RAIL_SPLIT, StudioEntranceAnim.SLIDE_LEFT, 150, 14f, true),
    system("sys_bauhaus_grid", 14, "Bauhaus Grid", "Primary Constructivist", "Architectural split-tone blocks, razor square corners & crimson focal bands.", "Geometric", true, StudioBgMode.SPLIT_TONE, 0xFFF2EFE9, 0xFFE2DDD2, StudioCardLayout.NOTCH, 0xFFFFFFFF, 0xFFF0ECE2, 0xFF1A1A1A, 1.5f, 0f, 0xFFC81E1E, 0xFFFFFFFF, 0xFF161616, 0xFF57534E, "URBANIST", "WORK_SANS", true, StudioButtonVariant.FILLED, 0f, StudioNavLayout.SEGMENTED_STRIP, StudioClockStyle.SWISS_SPLIT, StudioWingArrangement.BENTO_GRID, StudioEntranceAnim.SNAP_INSTANT, 130, 16f, true),
    system("sys_eink_reader", 15, "E-Ink Reader", "High-Contrast Paper", "Pure matte monochrome daylight ink, zero blur, crisp outlines & instant refresh.", "Minimal", true, StudioBgMode.SOLID, 0xFFF7F7F5, 0xFFECECE8, StudioCardLayout.BORDERED, 0xFFFFFFFF, 0xFFF0F0EC, 0xFF181818, 1.5f, 4f, 0xFF111111, 0xFFFFFFFF, 0xFF111111, 0xFF444444, "LIBRE_BASKERVILLE", "WORK_SANS", false, StudioButtonVariant.OUTLINED, 2f, StudioNavLayout.TOP_TABS, StudioClockStyle.EDITORIAL_STACKED, StudioWingArrangement.MINIMAL_ROWS, StudioEntranceAnim.SNAP_INSTANT, 0, 18f, true),
    system("sys_carbon_console", 16, "Carbon Console", "Living Room Shelf", "Horizontal glossy-dark card shelf, wide thumb-friendly tiles & emerald pulse.", "Console", false, StudioBgMode.GRADIENT, 0xFF0C1014, 0xFF142026, StudioCardLayout.FLOATING, 0xFF161D24, 0xFF212C36, 0x2E34D399, 1f, 16f, 0xFF34D399, 0xFF061A12, 0xFFF1F7F5, 0xFF8EA7A0, "EXO_2", "BARLOW", false, StudioButtonVariant.FILLED, 12f, StudioNavLayout.BOTTOM_BAR, StudioClockStyle.ANALOG_DIAL, StudioWingArrangement.CONSOLE_SHELF, StudioEntranceAnim.SLIDE_LEFT, 190),
    system("sys_terracotta_arch", 17, "Terracotta Arch", "Mediterranean Sunlit", "Warm limestone sand, high-radius arched cards, serif display & burnt sienna ink.", "Tactile", true, StudioBgMode.DUOTONE, 0xFFF3EAE0, 0xFFE6D5C3, StudioCardLayout.PILL_ISLAND, 0xFFFBF5EE, 0xFFF0E3D5, 0xFFD9C3AE, 1f, 30f, 0xFFB55233, 0xFFFFF8F2, 0xFF2F1F16, 0xFF7A5F4E, "DM_SERIF_DISPLAY", "PLUS_JAKARTA_SANS", false, StudioButtonVariant.FILLED, 999f, StudioNavLayout.SEGMENTED_STRIP, StudioClockStyle.ANALOG_DIAL, StudioWingArrangement.FLOATING_ISLANDS, StudioEntranceAnim.RISE_UP, 240, 20f),
    system("sys_amber_terminal", 18, "Amber Terminal", "Phosphor Workstation", "Retro workstation dark tone, warm phosphor amber text & crisp bordered keycaps.", "Technical", false, StudioBgMode.SOLID, 0xFF120E08, 0xFF1B140A, StudioCardLayout.BORDERED, 0xFF17120A, 0xFF221A0E, 0xFF4A3619, 1f, 2f, 0xFFFFB000, 0xFF140E05, 0xFFFFCC66, 0xFF9F7A38, "IBM_PLEX_MONO", "IBM_PLEX_MONO", true, StudioButtonVariant.OUTLINED, 2f, StudioNavLayout.TOP_TABS, StudioClockStyle.MONO_HUD, StudioWingArrangement.DENSE_DASHBOARD, StudioEntranceAnim.SNAP_INSTANT, 80, 14f, true),
    system("sys_graphite_minimal", 19, "Graphite Minimal", "Quiet Monochrome Studio", "Whisper-quiet slate layers, borderless tonal contrast & restrained silver accents.", "Minimal", false, StudioBgMode.SOLID, 0xFF151618, 0xFF1B1C20, StudioCardLayout.MINIMAL_OPEN, 0xFF1D1F23, 0xFF25282D, 0x12FFFFFF, 1f, 14f, 0xFFD4DAE3, 0xFF141518, 0xFFECEEF1, 0xFF8E949E, "DM_SANS", "DM_SANS", false, StudioButtonVariant.TONAL, 10f, StudioNavLayout.MINIMAL_TEXT, StudioClockStyle.MINIMAL_INLINE, StudioWingArrangement.MINIMAL_ROWS, StudioEntranceAnim.FADE_SCALE, 180, 20f, true),
    system("sys_kinetic_poster", 20, "Kinetic Poster", "Editorial Impact", "Oversized display rhythm, stark matte black surfaces & electric chartreuse CTAs.", "Spatial", false, StudioBgMode.SPLIT_TONE, 0xFF0B0C0B, 0xFF141612, StudioCardLayout.NOTCH, 0xFF141614, 0xFF1E221D, 0xFF2C3328, 1f, 16f, 0xFFC5F135, 0xFF0D1008, 0xFFF7FAF3, 0xFF99A391, "SYNE", "PLUS_JAKARTA_SANS", false, StudioButtonVariant.FILLED, 14f, StudioNavLayout.FLOATING_DOCK, StudioClockStyle.SWISS_SPLIT, StudioWingArrangement.CONSOLE_SHELF, StudioEntranceAnim.SPRING_BOUNCE, 250),
  )

  val DefaultConfig: ModularStudioConfig = All.first().config

  fun findById(id: String): StudioDesignSystem =
    All.firstOrNull { it.id == id } ?: All.first()

  fun mixModule(
    current: ModularStudioConfig,
    category: StudioCategoryId,
    source: StudioDesignSystem,
  ): ModularStudioConfig {
    val s = source.config
    return when (category) {
      StudioCategoryId.BACKGROUND -> current.copy(background = s.background)
      StudioCategoryId.CARD -> current.copy(card = s.card)
      StudioCategoryId.TYPOGRAPHY -> current.copy(typography = s.typography)
      StudioCategoryId.BUTTON -> current.copy(button = s.button)
      StudioCategoryId.NAVIGATION -> current.copy(navigation = s.navigation)
      StudioCategoryId.CLOCK -> current.copy(clock = s.clock)
      StudioCategoryId.WIDGET -> current.copy(widget = s.widget)
      StudioCategoryId.EFFECTS -> current.copy(effects = s.effects)
      StudioCategoryId.SHAPE -> current.copy(shape = s.shape)
    }
  }

  fun resetModule(current: ModularStudioConfig, category: StudioCategoryId): ModularStudioConfig =
    mixModule(current, category, findById(current.baseSystemId))
}
