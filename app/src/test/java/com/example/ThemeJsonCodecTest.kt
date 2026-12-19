package com.example

import com.example.data.preferences.ThemeJsonCodec
import com.example.model.ClockOrientation
import com.example.model.ClockStyle
import com.example.model.LauncherFont
import com.example.model.LauncherUiSurface
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class ThemeJsonCodecTest {

  @Test
  fun builtInThemesFontsClocksAndSurfaces_meetScaleAndAreDistinct() {
    val startNs = System.nanoTime()
    val builtIns = ThemeJsonCodec.builtInThemes()
    val elapsedMs = (System.nanoTime() - startNs) / 1_000_000.0
    assertTrue("Expected at least 115 built-in themes, got ${builtIns.size}", builtIns.size >= 115)
    assertTrue("Expected at least 106 fonts, got ${LauncherFont.entries.size}", LauncherFont.entries.size >= 106)
    assertEquals("Expected 100 distinct visible clock styles", 100, ClockStyle.entries.size - 1)
    assertEquals("Expected exactly 2 built-in UI interfaces", 2, LauncherUiSurface.entries.size)
    assertEquals(LauncherUiSurface.GLASS_UI, LauncherUiSurface.entries.first())
    assertTrue("Glass UI flagship theme missing", builtIns.any { it.id == "theme_ember_glass" && it.uiSurface == LauncherUiSurface.GLASS_UI })
    assertTrue("Alternative UI flagship theme missing", builtIns.any { it.id == "theme_lc_studio" && it.uiSurface == LauncherUiSurface.ALTERNATIVE_UI })
    assertTrue("Pinterest Curated theme collection missing", builtIns.count { it.category == "Pinterest Curated" } >= 8)
    assertTrue("Designer Swiss Railway Grid theme missing", builtIns.any { it.id == "theme_swiss_timetable" })
    assertEquals(builtIns.size, builtIns.map { it.id }.distinct().size)
    assertTrue("Built-in theme lookup took unexpectedly long: ${elapsedMs}ms", elapsedMs < 2_000.0)
  }

  @Test
  fun encodeAndDecode_roundTripsModularThemeWithSurfaceAndOrientation() {
    val first = ThemeJsonCodec.builtInThemes().first()
    val source = first.copy(
      name = "Round Trip Mix",
      category = "Custom Studio",
      uiSurface = LauncherUiSurface.ALTERNATIVE_UI,
      clock = first.clock.copy(
        style = ClockStyle.RADAR_SONAR_SWEEP,
        orientation = ClockOrientation.TILTED_LEFT,
        font = LauncherFont.JETBRAINS_MONO,
        fontWeight = 700,
        letterSpacingSp = 0.08f,
      ),
      appList = first.appList.copy(
        gridColumns = 3,
        iconCornerRadiusDp = 18f,
        fontWeight = 600,
      ),
      widgetDashboard = first.widgetDashboard.copy(
        columns = 3,
        gridSpacingDp = 16f,
        cardCornerRadiusDp = 28f,
      ),
    )
    val encoded = ThemeJsonCodec.encode(source)
    val decoded = ThemeJsonCodec.decode(encoded)
    assertNotNull(decoded)
    assertEquals("Round Trip Mix", decoded?.name)
    assertEquals("Custom Studio", decoded?.category)
    assertEquals(LauncherUiSurface.ALTERNATIVE_UI, decoded?.uiSurface)
    assertEquals(ClockStyle.RADAR_SONAR_SWEEP, decoded?.clock?.style)
    assertEquals(ClockOrientation.TILTED_LEFT, decoded?.clock?.orientation)
    assertEquals(LauncherFont.JETBRAINS_MONO, decoded?.clock?.font)
    assertEquals(700, decoded?.clock?.fontWeight)
    assertEquals(0.08f, decoded?.clock?.letterSpacingSp ?: 0f, 0.001f)
    assertEquals(3, decoded?.appList?.gridColumns)
    assertEquals(18f, decoded?.appList?.iconCornerRadiusDp ?: 0f, 0.01f)
    assertEquals(600, decoded?.appList?.fontWeight)
    assertEquals(3, decoded?.widgetDashboard?.columns)
    assertEquals(16f, decoded?.widgetDashboard?.gridSpacingDp ?: 0f, 0.01f)
    assertEquals(28f, decoded?.widgetDashboard?.cardCornerRadiusDp ?: 0f, 0.01f)
  }

  @Test
  fun decodeInvalidJson_returnsNullSafely() {
    assertNull(ThemeJsonCodec.decode("{invalid-json"))
  }

  @Test
  fun emberGlassAndLcStudioThemes_arePresentAndKeepIndependentSettingsDefaults() {
    val builtIns = ThemeJsonCodec.builtInThemes()
    val ember = builtIns.firstOrNull { it.id == "theme_ember_glass" }
    val studio = builtIns.firstOrNull { it.id == "theme_lc_studio" }
    assertNotNull(ember)
    assertEquals(0xFFFF5A14, ember!!.accentColorArgb)
    assertEquals(LauncherUiSurface.GLASS_UI, ember.uiSurface)
    assertTrue(ember.isBuiltIn)
    assertNotNull(studio)
    assertEquals(LauncherUiSurface.ALTERNATIVE_UI, studio!!.uiSurface)
    assertTrue(studio.isBuiltIn)
  }
}
