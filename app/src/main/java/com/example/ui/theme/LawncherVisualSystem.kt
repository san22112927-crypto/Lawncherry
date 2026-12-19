package com.example.ui.theme

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.model.LauncherUiSurface

/**
 * Unified visual design token contract powering the three distinct LAWNCHER interfaces:
 * - UI 1: HUME_GLASS (default nocturnal translucent glass + ember orange)
 * - UI 2: ZEST_CHARCOAL (matte dark bento + vivid yellow hero + circular ring + mint)
 * - UI 3: DOMORE_LIME (stark high-contrast near-black + electric lime + coral alerts)
 */
@Immutable
data class LawncherVisualTokens(
  val surface: LauncherUiSurface,
  val label: String,
  val backdropColor: Color,
  val drawerScrimTop: Color,
  val drawerScrimMid: Color,
  val drawerScrimBottom: Color,
  val cardColor: Color,
  val cardElevatedColor: Color,
  val heroCardColor: Color,
  val onHeroColor: Color,
  val heroMutedColor: Color,
  val accentColor: Color,
  val onAccentColor: Color,
  val secondaryAccent: Color,
  val onSecondaryAccent: Color,
  val alertColor: Color,
  val textPrimary: Color,
  val textSecondary: Color,
  val borderColor: Color,
  val borderActiveColor: Color,
  val borderWidth: Dp,
  val cardCornerRadius: Dp,
  val heroCornerRadius: Dp,
  val controlCornerRadius: Dp,
  val useGlassEffect: Boolean,
  val useTabularNumbers: Boolean,
  val uppercaseMicroLabels: Boolean,
  val useUnderlineTabs: Boolean,
) {
  val cardShape: Shape get() = RoundedCornerShape(cardCornerRadius)
  val heroShape: Shape get() = RoundedCornerShape(heroCornerRadius)
  val controlShape: Shape get() = RoundedCornerShape(controlCornerRadius)
  val drawerGradient: Brush
    get() = Brush.verticalGradient(listOf(drawerScrimTop, drawerScrimMid, drawerScrimBottom))
}

val HumeGlassVisuals = LawncherVisualTokens(
  surface = LauncherUiSurface.HUME_GLASS,
  label = "UI 1 · Hume Glass",
  backdropColor = HumeBackdrop,
  drawerScrimTop = Color(0xF0080B10),
  drawerScrimMid = Color(0xE60D121A),
  drawerScrimBottom = Color(0xDE070A0F),
  cardColor = HumeGlassCard,
  cardElevatedColor = HumeGlassElevated,
  heroCardColor = Color(0xD91A1514),
  onHeroColor = HumeInk,
  heroMutedColor = HumeMuted,
  accentColor = HumeEmber,
  onAccentColor = Color.White,
  secondaryAccent = HumeEmberSoft,
  onSecondaryAccent = Color(0xFF1A0902),
  alertColor = Color(0xFFFF6B5B),
  textPrimary = HumeInk,
  textSecondary = HumeMuted,
  borderColor = HumeGlassBorder,
  borderActiveColor = HumeBorderStrong,
  borderWidth = 1.dp,
  cardCornerRadius = 22.dp,
  heroCornerRadius = 28.dp,
  controlCornerRadius = 999.dp,
  useGlassEffect = true,
  useTabularNumbers = false,
  uppercaseMicroLabels = false,
  useUnderlineTabs = false,
)

val ZestCharcoalVisuals = LawncherVisualTokens(
  surface = LauncherUiSurface.ZEST_CHARCOAL,
  label = "UI 2 · Zest Charcoal",
  backdropColor = ZestBackdrop,
  drawerScrimTop = Color(0xF5121417),
  drawerScrimMid = Color(0xF016191D),
  drawerScrimBottom = Color(0xEB101215),
  cardColor = ZestCard,
  cardElevatedColor = ZestCardElevated,
  heroCardColor = ZestAmber,
  onHeroColor = ZestAmberDark,
  heroMutedColor = Color(0xFF4A3D08),
  accentColor = ZestAmber,
  onAccentColor = ZestAmberDark,
  secondaryAccent = ZestMint,
  onSecondaryAccent = Color(0xFF102414),
  alertColor = ZestPeach,
  textPrimary = ZestInk,
  textSecondary = ZestMuted,
  borderColor = ZestBorder,
  borderActiveColor = ZestAmber,
  borderWidth = 1.dp,
  cardCornerRadius = 26.dp,
  heroCornerRadius = 30.dp,
  controlCornerRadius = 999.dp,
  useGlassEffect = false,
  useTabularNumbers = true,
  uppercaseMicroLabels = false,
  useUnderlineTabs = false,
)

val DoMoreLimeVisuals = LawncherVisualTokens(
  surface = LauncherUiSurface.DOMORE_LIME,
  label = "UI 3 · DoMORE Lime",
  backdropColor = DoMoreBackdrop,
  drawerScrimTop = Color(0xFA0C0D0F),
  drawerScrimMid = Color(0xF50E1013),
  drawerScrimBottom = Color(0xF0090A0C),
  cardColor = DoMoreCard,
  cardElevatedColor = DoMoreCardElevated,
  heroCardColor = DoMoreLime,
  onHeroColor = DoMoreLimeInk,
  heroMutedColor = Color(0xFF2B3507),
  accentColor = DoMoreLime,
  onAccentColor = DoMoreLimeInk,
  secondaryAccent = DoMoreCoral,
  onSecondaryAccent = Color(0xFF1D0706),
  alertColor = DoMoreCoral,
  textPrimary = DoMoreInk,
  textSecondary = DoMoreMuted,
  borderColor = DoMoreBorder,
  borderActiveColor = DoMoreLime,
  borderWidth = 1.25.dp,
  cardCornerRadius = 14.dp,
  heroCornerRadius = 16.dp,
  controlCornerRadius = 10.dp,
  useGlassEffect = false,
  useTabularNumbers = true,
  uppercaseMicroLabels = true,
  useUnderlineTabs = true,
)

fun resolveLawncherVisuals(surface: LauncherUiSurface): LawncherVisualTokens =
  when (surface) {
    LauncherUiSurface.HUME_GLASS -> HumeGlassVisuals
    LauncherUiSurface.ZEST_CHARCOAL -> ZestCharcoalVisuals
    LauncherUiSurface.DOMORE_LIME -> DoMoreLimeVisuals
  }

val LocalLawncherVisuals = staticCompositionLocalOf { HumeGlassVisuals }
