package com.example.ui.theme

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

/** Raw palette as ARGB Longs so it can be unit-tested without Compose. */
object LcPalette {
  const val CharcoalBg = 0xFF121416L
  const val CharcoalCard = 0xFF1C1F22L
  const val CharcoalCardHigh = 0xFF262A2EL
  const val InkOnDark = 0xFFF4F5F2L
  const val MutedOnDark = 0xFFA4A9AFL
  const val Lime = 0xFFC5F135L
  const val Yellow = 0xFFF7C52BL
  const val Coral = 0xFFF4655DL
  const val Mint = 0xFFBFE8C4L
  const val InkOnAccent = 0xFF101214L

  const val PaperBg = 0xFFF5F6F1L
  const val PaperCard = 0xFFFFFFFFL
  const val PaperCardHigh = 0xFFE9EBE3L
  const val InkOnLight = 0xFF101214L
  const val MutedOnLight = 0xFF4B525AL
  const val LimeOnLight = 0xFF5E7F00L
}

@Immutable
data class LawncherColors(
  val bg: Color,
  val card: Color,
  val cardHigh: Color,
  val ink: Color,
  val muted: Color,
  val lime: Color,
  val yellow: Color,
  val coral: Color,
  val mint: Color,
  val inkOnAccent: Color,
  val hairline: Color,
  val isDark: Boolean,
) {
  companion object {
    fun dark() =
      LawncherColors(
        bg = Color(LcPalette.CharcoalBg),
        card = Color(LcPalette.CharcoalCard),
        cardHigh = Color(LcPalette.CharcoalCardHigh),
        ink = Color(LcPalette.InkOnDark),
        muted = Color(LcPalette.MutedOnDark),
        lime = Color(LcPalette.Lime),
        yellow = Color(LcPalette.Yellow),
        coral = Color(LcPalette.Coral),
        mint = Color(LcPalette.Mint),
        inkOnAccent = Color(LcPalette.InkOnAccent),
        hairline = Color(0x1FFFFFFF),
        isDark = true,
      )

    fun light() =
      LawncherColors(
        bg = Color(LcPalette.PaperBg),
        card = Color(LcPalette.PaperCard),
        cardHigh = Color(LcPalette.PaperCardHigh),
        ink = Color(LcPalette.InkOnLight),
        muted = Color(LcPalette.MutedOnLight),
        lime = Color(LcPalette.Lime),
        yellow = Color(LcPalette.Yellow),
        coral = Color(LcPalette.Coral),
        mint = Color(LcPalette.Mint),
        inkOnAccent = Color(LcPalette.InkOnAccent),
        hairline = Color(0x1F101214),
        isDark = false,
      )
  }
}

val LocalLawncherColors = staticCompositionLocalOf { LawncherColors.dark() }

/** Usage: MaterialTheme.lawncher.lime */
val MaterialTheme.lawncher: LawncherColors
  @Composable @ReadOnlyComposable get() = LocalLawncherColors.current

object LcShapes {
  val Card = RoundedCornerShape(28.dp)
  val CardSmall = RoundedCornerShape(20.dp)
  val Pill = RoundedCornerShape(percent = 50)
  val Sheet = RoundedCornerShape(topStart = 32.dp, topEnd = 32.dp)
}

object LcSpacing {
  val xs = 4.dp
  val sm = 8.dp
  val md = 12.dp
  val lg = 16.dp
  val xl = 24.dp
  /** Minimum interactive size (Material / WCAG touch target). */
  val minTouch = 48.dp
}
