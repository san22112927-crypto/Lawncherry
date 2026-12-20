package com.example.ui.studio

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import org.json.JSONArray
import org.json.JSONObject

/**
 * 9 independent customization module categories powering LAWNCHER's modular
 * Left Wing and Customization Studio. Every design system is a pure configuration
 * of these modules rather than a hardcoded screen clone.
 */
enum class StudioCategoryId(val label: String, val shortLabel: String) {
  BACKGROUND("Backgrounds", "Background"),
  CARD("Cards & Containers", "Cards"),
  TYPOGRAPHY("Typography", "Type"),
  BUTTON("Buttons & Controls", "Buttons"),
  NAVIGATION("Navigation", "Nav"),
  CLOCK("Clock Presentation", "Clock"),
  WIDGET("Widgets & Info Cards", "Widgets"),
  EFFECTS("Effects & Animation", "Motion"),
  SHAPE("Shapes & Dimensions", "Shape"),
}

enum class StudioBgMode { SOLID, GRADIENT, LAYERED, GLASS, DOT_GRID, WIREFRAME, PAPER, DUOTONE, RADIAL_GLOW, SPLIT_TONE }
enum class StudioCardLayout { STANDARD, FLOATING, BORDERED, EDITORIAL_RULED, FLAT_TILE, NOTCH, PILL_ISLAND, OFFSET_SHADOW, GLASS_FROST, MINIMAL_OPEN, CHAMFER }
enum class StudioButtonVariant { FILLED, OUTLINED, TONAL, GHOST, BRUTAL_OFFSET, PILL_CAPSULE, SHARP_TAB, UNDERLINE }
enum class StudioNavLayout { TOP_TABS, BOTTOM_BAR, RAIL_LEFT, SEGMENTED_STRIP, EDITORIAL_INDEX, FLOATING_DOCK, MINIMAL_TEXT, GRID_TILES }
enum class StudioWingArrangement { VERTICAL_DECK, BENTO_GRID, RAIL_SPLIT, EDITORIAL_INDEX, CONSOLE_SHELF, DENSE_DASHBOARD, FLOATING_ISLANDS, MINIMAL_ROWS }
enum class StudioClockStyle { SWISS_SPLIT, MINIMAL_INLINE, EDITORIAL_STACKED, ANALOG_DIAL, SPLIT_FLAP, MONO_HUD, ORBIT_RING, WORD_PROSE, BENTO_QUAD, BRUTALIST_BOX }
enum class StudioEntranceAnim { SLIDE_LEFT, FADE_SCALE, RISE_UP, SNAP_INSTANT, SPRING_BOUNCE }

@Immutable
data class StudioBackgroundModule(
  val sourceSystemId: String = "sys_obsidian_glass",
  val mode: StudioBgMode = StudioBgMode.GLASS,
  val baseColorArgb: Long = 0xFF0A0D12,
  val secondaryColorArgb: Long = 0xFF141B26,
  val accentTintArgb: Long = 0xFFFF5A14,
  val opacity: Float = 0.90f,
  val isLight: Boolean = false,
)

@Immutable
data class StudioCardModule(
  val sourceSystemId: String = "sys_obsidian_glass",
  val layout: StudioCardLayout = StudioCardLayout.GLASS_FROST,
  val fillColorArgb: Long = 0xFF171C24,
  val elevatedColorArgb: Long = 0xFF212936,
  val borderColorArgb: Long = 0x24FFFFFF,
  val borderWidthDp: Float = 1f,
  val cornerRadiusDp: Float = 22f,
  val paddingDp: Float = 16f,
  val gapDp: Float = 12f,
  val opacity: Float = 0.80f,
)

@Immutable
data class StudioTypographyModule(
  val sourceSystemId: String = "sys_obsidian_glass",
  val displayFontName: String = "PLUS_JAKARTA_SANS",
  val bodyFontName: String = "DM_SANS",
  val scale: Float = 1.0f,
  val headingWeight: Int = 700,
  val inkColorArgb: Long = 0xFFF5F6F8,
  val mutedColorArgb: Long = 0xFF9DA5B4,
  val uppercaseHeadings: Boolean = false,
)

@Immutable
data class StudioButtonModule(
  val sourceSystemId: String = "sys_obsidian_glass",
  val variant: StudioButtonVariant = StudioButtonVariant.FILLED,
  val cornerRadiusDp: Float = 999f,
  val fillColorArgb: Long = 0xFFFF5A14,
  val textColorArgb: Long = 0xFFFFFFFF,
  val opacity: Float = 1f,
)

@Immutable
data class StudioNavigationModule(
  val sourceSystemId: String = "sys_obsidian_glass",
  val layout: StudioNavLayout = StudioNavLayout.FLOATING_DOCK,
  val bgColorArgb: Long = 0xFF11161E,
  val bgOpacity: Float = 0.86f,
  val activeColorArgb: Long = 0xFFFF5A14,
  val activeInkColorArgb: Long = 0xFFFFFFFF,
  val inactiveColorArgb: Long = 0xFF9DA5B4,
  val itemSpacingDp: Float = 6f,
)

@Immutable
data class StudioClockModule(
  val sourceSystemId: String = "sys_obsidian_glass",
  val style: StudioClockStyle = StudioClockStyle.SWISS_SPLIT,
  val sizeSp: Float = 32f,
  val colorArgb: Long = 0xFFF5F6F8,
  val accentColorArgb: Long = 0xFFFF5A14,
  val showDate: Boolean = true,
  val showSeconds: Boolean = false,
  val use24Hour: Boolean = false,
)

@Immutable
data class StudioWidgetModule(
  val sourceSystemId: String = "sys_obsidian_glass",
  val arrangement: StudioWingArrangement = StudioWingArrangement.FLOATING_ISLANDS,
  val radiusDp: Float = 22f,
  val borderWidthDp: Float = 1f,
  val paddingDp: Float = 14f,
  val gapDp: Float = 12f,
  val bgOpacity: Float = 0.78f,
  val showDividers: Boolean = false,
)

@Immutable
data class StudioEffectsModule(
  val sourceSystemId: String = "sys_obsidian_glass",
  val entrance: StudioEntranceAnim = StudioEntranceAnim.FADE_SCALE,
  val durationMs: Int = 200,
  val shadowIntensity: Float = 0.35f,
)

@Immutable
data class StudioShapeModule(
  val sourceSystemId: String = "sys_obsidian_glass",
  val cardRadiusDp: Float = 22f,
  val controlRadiusDp: Float = 999f,
  val outerPaddingDp: Float = 16f,
  val spacingScale: Float = 1.0f,
)

@Immutable
data class ModularStudioConfig(
  val baseSystemId: String = "sys_obsidian_glass",
  val background: StudioBackgroundModule = StudioBackgroundModule(),
  val card: StudioCardModule = StudioCardModule(),
  val typography: StudioTypographyModule = StudioTypographyModule(),
  val button: StudioButtonModule = StudioButtonModule(),
  val navigation: StudioNavigationModule = StudioNavigationModule(),
  val clock: StudioClockModule = StudioClockModule(),
  val widget: StudioWidgetModule = StudioWidgetModule(),
  val effects: StudioEffectsModule = StudioEffectsModule(),
  val shape: StudioShapeModule = StudioShapeModule(),
) {
  fun mixedCount(): Int {
    val sources = listOf(
      background.sourceSystemId,
      card.sourceSystemId,
      typography.sourceSystemId,
      button.sourceSystemId,
      navigation.sourceSystemId,
      clock.sourceSystemId,
      widget.sourceSystemId,
      effects.sourceSystemId,
      shape.sourceSystemId,
    )
    return sources.count { it != baseSystemId }
  }
}

@Immutable
data class StudioDesignSystem(
  val id: String,
  val number: Int,
  val name: String,
  val archetype: String,
  val tagline: String,
  val family: String,
  val isLight: Boolean,
  val config: ModularStudioConfig,
)

@Immutable
data class SavedStudioPreset(
  val id: String,
  val name: String,
  val description: String,
  val updatedAtMillis: Long,
  val config: ModularStudioConfig,
)

fun Long.toStudioColor(): Color = Color(this.toInt())

object ModularStudioCodec {
  fun encodeConfig(c: ModularStudioConfig): String =
    JSONObject().apply {
      put("baseSystemId", c.baseSystemId)
      put("bg", JSONObject().apply {
        put("src", c.background.sourceSystemId)
        put("mode", c.background.mode.name)
        put("base", c.background.baseColorArgb)
        put("sec", c.background.secondaryColorArgb)
        put("acc", c.background.accentTintArgb)
        put("op", c.background.opacity.toDouble())
        put("light", c.background.isLight)
      })
      put("card", JSONObject().apply {
        put("src", c.card.sourceSystemId)
        put("layout", c.card.layout.name)
        put("fill", c.card.fillColorArgb)
        put("elev", c.card.elevatedColorArgb)
        put("border", c.card.borderColorArgb)
        put("bw", c.card.borderWidthDp.toDouble())
        put("r", c.card.cornerRadiusDp.toDouble())
        put("pad", c.card.paddingDp.toDouble())
        put("gap", c.card.gapDp.toDouble())
        put("op", c.card.opacity.toDouble())
      })
      put("type", JSONObject().apply {
        put("src", c.typography.sourceSystemId)
        put("df", c.typography.displayFontName)
        put("bf", c.typography.bodyFontName)
        put("scale", c.typography.scale.toDouble())
        put("hw", c.typography.headingWeight)
        put("ink", c.typography.inkColorArgb)
        put("muted", c.typography.mutedColorArgb)
        put("upper", c.typography.uppercaseHeadings)
      })
      put("btn", JSONObject().apply {
        put("src", c.button.sourceSystemId)
        put("var", c.button.variant.name)
        put("r", c.button.cornerRadiusDp.toDouble())
        put("fill", c.button.fillColorArgb)
        put("text", c.button.textColorArgb)
        put("op", c.button.opacity.toDouble())
      })
      put("nav", JSONObject().apply {
        put("src", c.navigation.sourceSystemId)
        put("layout", c.navigation.layout.name)
        put("bg", c.navigation.bgColorArgb)
        put("op", c.navigation.bgOpacity.toDouble())
        put("act", c.navigation.activeColorArgb)
        put("actInk", c.navigation.activeInkColorArgb)
        put("inact", c.navigation.inactiveColorArgb)
        put("sp", c.navigation.itemSpacingDp.toDouble())
      })
      put("clk", JSONObject().apply {
        put("src", c.clock.sourceSystemId)
        put("style", c.clock.style.name)
        put("sz", c.clock.sizeSp.toDouble())
        put("col", c.clock.colorArgb)
        put("acc", c.clock.accentColorArgb)
        put("date", c.clock.showDate)
        put("sec", c.clock.showSeconds)
        put("h24", c.clock.use24Hour)
      })
      put("wdg", JSONObject().apply {
        put("src", c.widget.sourceSystemId)
        put("arr", c.widget.arrangement.name)
        put("r", c.widget.radiusDp.toDouble())
        put("bw", c.widget.borderWidthDp.toDouble())
        put("pad", c.widget.paddingDp.toDouble())
        put("gap", c.widget.gapDp.toDouble())
        put("op", c.widget.bgOpacity.toDouble())
        put("div", c.widget.showDividers)
      })
      put("fx", JSONObject().apply {
        put("src", c.effects.sourceSystemId)
        put("ent", c.effects.entrance.name)
        put("dur", c.effects.durationMs)
        put("sh", c.effects.shadowIntensity.toDouble())
      })
      put("shp", JSONObject().apply {
        put("src", c.shape.sourceSystemId)
        put("cr", c.shape.cardRadiusDp.toDouble())
        put("kr", c.shape.controlRadiusDp.toDouble())
        put("opad", c.shape.outerPaddingDp.toDouble())
        put("sc", c.shape.spacingScale.toDouble())
      })
    }.toString()

  fun decodeConfig(raw: String?): ModularStudioConfig {
    if (raw.isNullOrBlank()) return StudioDesignSystems.DefaultConfig
    return runCatching {
      val j = JSONObject(raw)
      val baseId = j.optString("baseSystemId", StudioDesignSystems.DefaultConfig.baseSystemId)
      val fallback = StudioDesignSystems.findById(baseId).config
      val bg = j.optJSONObject("bg")
      val card = j.optJSONObject("card")
      val type = j.optJSONObject("type")
      val btn = j.optJSONObject("btn")
      val nav = j.optJSONObject("nav")
      val clk = j.optJSONObject("clk")
      val wdg = j.optJSONObject("wdg")
      val fx = j.optJSONObject("fx")
      val shp = j.optJSONObject("shp")
      ModularStudioConfig(
        baseSystemId = baseId,
        background = bg?.let {
          StudioBackgroundModule(
            sourceSystemId = it.optString("src", baseId),
            mode = enumOr(it.optString("mode"), fallback.background.mode),
            baseColorArgb = it.optLong("base", fallback.background.baseColorArgb),
            secondaryColorArgb = it.optLong("sec", fallback.background.secondaryColorArgb),
            accentTintArgb = it.optLong("acc", fallback.background.accentTintArgb),
            opacity = it.optDouble("op", fallback.background.opacity.toDouble()).toFloat(),
            isLight = it.optBoolean("light", fallback.background.isLight),
          )
        } ?: fallback.background,
        card = card?.let {
          StudioCardModule(
            sourceSystemId = it.optString("src", baseId),
            layout = enumOr(it.optString("layout"), fallback.card.layout),
            fillColorArgb = it.optLong("fill", fallback.card.fillColorArgb),
            elevatedColorArgb = it.optLong("elev", fallback.card.elevatedColorArgb),
            borderColorArgb = it.optLong("border", fallback.card.borderColorArgb),
            borderWidthDp = it.optDouble("bw", fallback.card.borderWidthDp.toDouble()).toFloat(),
            cornerRadiusDp = it.optDouble("r", fallback.card.cornerRadiusDp.toDouble()).toFloat(),
            paddingDp = it.optDouble("pad", fallback.card.paddingDp.toDouble()).toFloat(),
            gapDp = it.optDouble("gap", fallback.card.gapDp.toDouble()).toFloat(),
            opacity = it.optDouble("op", fallback.card.opacity.toDouble()).toFloat(),
          )
        } ?: fallback.card,
        typography = type?.let {
          StudioTypographyModule(
            sourceSystemId = it.optString("src", baseId),
            displayFontName = it.optString("df", fallback.typography.displayFontName),
            bodyFontName = it.optString("bf", fallback.typography.bodyFontName),
            scale = it.optDouble("scale", fallback.typography.scale.toDouble()).toFloat(),
            headingWeight = it.optInt("hw", fallback.typography.headingWeight),
            inkColorArgb = it.optLong("ink", fallback.typography.inkColorArgb),
            mutedColorArgb = it.optLong("muted", fallback.typography.mutedColorArgb),
            uppercaseHeadings = it.optBoolean("upper", fallback.typography.uppercaseHeadings),
          )
        } ?: fallback.typography,
        button = btn?.let {
          StudioButtonModule(
            sourceSystemId = it.optString("src", baseId),
            variant = enumOr(it.optString("var"), fallback.button.variant),
            cornerRadiusDp = it.optDouble("r", fallback.button.cornerRadiusDp.toDouble()).toFloat(),
            fillColorArgb = it.optLong("fill", fallback.button.fillColorArgb),
            textColorArgb = it.optLong("text", fallback.button.textColorArgb),
            opacity = it.optDouble("op", fallback.button.opacity.toDouble()).toFloat(),
          )
        } ?: fallback.button,
        navigation = nav?.let {
          StudioNavigationModule(
            sourceSystemId = it.optString("src", baseId),
            layout = enumOr(it.optString("layout"), fallback.navigation.layout),
            bgColorArgb = it.optLong("bg", fallback.navigation.bgColorArgb),
            bgOpacity = it.optDouble("op", fallback.navigation.bgOpacity.toDouble()).toFloat(),
            activeColorArgb = it.optLong("act", fallback.navigation.activeColorArgb),
            activeInkColorArgb = it.optLong("actInk", fallback.navigation.activeInkColorArgb),
            inactiveColorArgb = it.optLong("inact", fallback.navigation.inactiveColorArgb),
            itemSpacingDp = it.optDouble("sp", fallback.navigation.itemSpacingDp.toDouble()).toFloat(),
          )
        } ?: fallback.navigation,
        clock = clk?.let {
          StudioClockModule(
            sourceSystemId = it.optString("src", baseId),
            style = enumOr(it.optString("style"), fallback.clock.style),
            sizeSp = it.optDouble("sz", fallback.clock.sizeSp.toDouble()).toFloat(),
            colorArgb = it.optLong("col", fallback.clock.colorArgb),
            accentColorArgb = it.optLong("acc", fallback.clock.accentColorArgb),
            showDate = it.optBoolean("date", fallback.clock.showDate),
            showSeconds = it.optBoolean("sec", fallback.clock.showSeconds),
            use24Hour = it.optBoolean("h24", fallback.clock.use24Hour),
          )
        } ?: fallback.clock,
        widget = wdg?.let {
          StudioWidgetModule(
            sourceSystemId = it.optString("src", baseId),
            arrangement = enumOr(it.optString("arr"), fallback.widget.arrangement),
            radiusDp = it.optDouble("r", fallback.widget.radiusDp.toDouble()).toFloat(),
            borderWidthDp = it.optDouble("bw", fallback.widget.borderWidthDp.toDouble()).toFloat(),
            paddingDp = it.optDouble("pad", fallback.widget.paddingDp.toDouble()).toFloat(),
            gapDp = it.optDouble("gap", fallback.widget.gapDp.toDouble()).toFloat(),
            bgOpacity = it.optDouble("op", fallback.widget.bgOpacity.toDouble()).toFloat(),
            showDividers = it.optBoolean("div", fallback.widget.showDividers),
          )
        } ?: fallback.widget,
        effects = fx?.let {
          StudioEffectsModule(
            sourceSystemId = it.optString("src", baseId),
            entrance = enumOr(it.optString("ent"), fallback.effects.entrance),
            durationMs = it.optInt("dur", fallback.effects.durationMs),
            shadowIntensity = it.optDouble("sh", fallback.effects.shadowIntensity.toDouble()).toFloat(),
          )
        } ?: fallback.effects,
        shape = shp?.let {
          StudioShapeModule(
            sourceSystemId = it.optString("src", baseId),
            cardRadiusDp = it.optDouble("cr", fallback.shape.cardRadiusDp.toDouble()).toFloat(),
            controlRadiusDp = it.optDouble("kr", fallback.shape.controlRadiusDp.toDouble()).toFloat(),
            outerPaddingDp = it.optDouble("opad", fallback.shape.outerPaddingDp.toDouble()).toFloat(),
            spacingScale = it.optDouble("sc", fallback.shape.spacingScale.toDouble()).toFloat(),
          )
        } ?: fallback.shape,
      )
    }.getOrDefault(StudioDesignSystems.DefaultConfig)
  }

  fun encodePresets(presets: List<SavedStudioPreset>): String {
    val arr = JSONArray()
    presets.forEach { p ->
      arr.put(JSONObject().apply {
        put("id", p.id)
        put("name", p.name)
        put("desc", p.description)
        put("ts", p.updatedAtMillis)
        put("cfg", encodeConfig(p.config))
      })
    }
    return arr.toString()
  }

  fun decodePresets(raw: String?): List<SavedStudioPreset> {
    if (raw.isNullOrBlank()) return emptyList()
    return runCatching {
      val arr = JSONArray(raw)
      buildList {
        for (i in 0 until arr.length()) {
          val obj = arr.optJSONObject(i) ?: continue
          add(
            SavedStudioPreset(
              id = obj.optString("id"),
              name = obj.optString("name", "Custom Preset"),
              description = obj.optString("desc", ""),
              updatedAtMillis = obj.optLong("ts", System.currentTimeMillis()),
              config = decodeConfig(obj.optString("cfg")),
            )
          )
        }
      }
    }.getOrDefault(emptyList())
  }

  private inline fun <reified T : Enum<T>> enumOr(name: String?, default: T): T =
    enumValues<T>().firstOrNull { it.name == name } ?: default
}
