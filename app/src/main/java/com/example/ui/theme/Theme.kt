package com.example.ui.theme

import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.ColorScheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.remember
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.platform.LocalContext
import com.example.model.LawncherDesignMode

val LocalLawncherDesignMode = staticCompositionLocalOf { LawncherDesignMode.GLASS }

private fun buildTintedDarkColorScheme(accentColor: Color): ColorScheme {
  val safeAccent =
    if (accentColor.luminance() < 0.28f) lerp(accentColor, Color.White, 0.52f)
    else accentColor
  val onPrimaryColor = if (safeAccent.luminance() > 0.55f) Color(0xFF0B0E14) else Color.White

  val bg = lerp(ObsidianNight, safeAccent, 0.03f)
  val surfLow = lerp(SlateSurface, safeAccent, 0.05f)
  val surfHigh = lerp(SlateSurfaceHigh, safeAccent, 0.08f)
  val primaryContainerColor = lerp(SlateSurfaceHigh, safeAccent, 0.22f)

  return darkColorScheme(
    primary = safeAccent,
    onPrimary = onPrimaryColor,
    primaryContainer = primaryContainerColor,
    onPrimaryContainer = MistInk,
    secondary = AlpineMint,
    onSecondary = Color(0xFF052017),
    secondaryContainer = lerp(SlateSurfaceHigh, AlpineMint, 0.16f),
    onSecondaryContainer = MistInk,
    tertiary = WarmAmber,
    onTertiary = Color(0xFF211300),
    background = bg,
    onBackground = MistInk,
    surface = surfLow,
    onSurface = MistInk,
    surfaceVariant = surfHigh,
    onSurfaceVariant = MutedSlate,
    surfaceContainerLowest = ObsidianNight,
    surfaceContainerLow = surfLow,
    surfaceContainer = lerp(surfLow, surfHigh, 0.45f),
    surfaceContainerHigh = surfHigh,
    surfaceContainerHighest = lerp(surfHigh, safeAccent, 0.12f),
    outline = HairlineBorder,
    outlineVariant = Color(0x12FFFFFF),
    error = CoralAlert,
  )
}

private fun buildTintedLightColorScheme(accentColor: Color): ColorScheme {
  val safeAccent =
    if (accentColor.luminance() > 0.72f) lerp(accentColor, LightInk, 0.45f)
    else accentColor
  val onPrimaryColor = if (safeAccent.luminance() > 0.55f) Color(0xFF0A0B0D) else Color.White
  val bg = lerp(LightCanvas, safeAccent, 0.03f)
  val surf = lerp(LightSurface, safeAccent, 0.04f)
  val surfHigh = lerp(LightSurfaceHigh, safeAccent, 0.08f)
  val primaryContainerColor = lerp(LightSurfaceHigh, safeAccent, 0.22f)

  return lightColorScheme(
    primary = safeAccent,
    onPrimary = onPrimaryColor,
    primaryContainer = primaryContainerColor,
    onPrimaryContainer = LightInk,
    secondary = Color(0xFF059669),
    onSecondary = Color.White,
    secondaryContainer = lerp(LightSurfaceHigh, Color(0xFF059669), 0.16f),
    onSecondaryContainer = LightInk,
    tertiary = Color(0xFFD97706),
    onTertiary = Color.White,
    background = bg,
    onBackground = LightInk,
    surface = surf,
    onSurface = LightInk,
    surfaceVariant = surfHigh,
    onSurfaceVariant = LightMuted,
    surfaceContainerLowest = Color.White,
    surfaceContainerLow = surf,
    surfaceContainer = lerp(surf, surfHigh, 0.45f),
    surfaceContainerHigh = surfHigh,
    surfaceContainerHighest = lerp(surfHigh, safeAccent, 0.12f),
    outline = Color(0x240A0B0D),
    outlineVariant = Color(0x140A0B0D),
    error = Color(0xFFE11D48),
  )
}

private fun buildLcDarkColorScheme(): ColorScheme =
  darkColorScheme(
    primary = Color(LcPalette.Lime),
    onPrimary = Color(LcPalette.InkOnAccent),
    primaryContainer = lerp(Color(LcPalette.CharcoalCardHigh), Color(LcPalette.Lime), 0.24f),
    onPrimaryContainer = Color(LcPalette.InkOnDark),
    secondary = Color(LcPalette.Mint),
    onSecondary = Color(LcPalette.InkOnAccent),
    secondaryContainer = lerp(Color(LcPalette.CharcoalCardHigh), Color(LcPalette.Mint), 0.20f),
    onSecondaryContainer = Color(LcPalette.InkOnDark),
    tertiary = Color(LcPalette.Yellow),
    onTertiary = Color(LcPalette.InkOnAccent),
    background = Color(LcPalette.CharcoalBg),
    onBackground = Color(LcPalette.InkOnDark),
    surface = Color(LcPalette.CharcoalCard),
    onSurface = Color(LcPalette.InkOnDark),
    surfaceVariant = Color(LcPalette.CharcoalCardHigh),
    onSurfaceVariant = Color(LcPalette.MutedOnDark),
    surfaceContainerLowest = Color(0xFF0C0E10),
    surfaceContainerLow = Color(LcPalette.CharcoalBg),
    surfaceContainer = Color(LcPalette.CharcoalCard),
    surfaceContainerHigh = Color(LcPalette.CharcoalCardHigh),
    surfaceContainerHighest = Color(0xFF30353A),
    outline = Color(0x1FFFFFFF),
    outlineVariant = Color(0x12FFFFFF),
    error = Color(LcPalette.Coral),
  )

private fun buildLcLightColorScheme(): ColorScheme =
  lightColorScheme(
    primary = Color(LcPalette.LimeOnLight),
    onPrimary = Color.White,
    primaryContainer = Color(LcPalette.Lime).copy(alpha = 0.35f),
    onPrimaryContainer = Color(LcPalette.InkOnLight),
    secondary = Color(0xFF2D6A4F),
    onSecondary = Color.White,
    secondaryContainer = Color(LcPalette.Mint),
    onSecondaryContainer = Color(LcPalette.InkOnLight),
    tertiary = Color(0xFF9A6B00),
    onTertiary = Color.White,
    background = Color(LcPalette.PaperBg),
    onBackground = Color(LcPalette.InkOnLight),
    surface = Color(LcPalette.PaperCard),
    onSurface = Color(LcPalette.InkOnLight),
    surfaceVariant = Color(LcPalette.PaperCardHigh),
    onSurfaceVariant = Color(LcPalette.MutedOnLight),
    surfaceContainerLowest = Color.White,
    surfaceContainerLow = Color(LcPalette.PaperBg),
    surfaceContainer = Color(LcPalette.PaperCard),
    surfaceContainerHigh = Color(LcPalette.PaperCardHigh),
    surfaceContainerHighest = Color(0xFFDDE0D6),
    outline = Color(0x1F101214),
    outlineVariant = Color(0x12101214),
    error = Color(0xFFC23B34),
  )

@Composable
fun RapidsLauncherTheme(
  darkTheme: Boolean = isSystemInDarkTheme(),
  dynamicColor: Boolean = false,
  accentArgb: Long = 0xFFA8C7FAL,
  designMode: LawncherDesignMode = LawncherDesignMode.GLASS,
  content: @Composable () -> Unit,
) {
  val colorScheme =
    when {
      dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
        val context = LocalContext.current
        if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
      }
      designMode == LawncherDesignMode.ALTERNATIVE -> {
        remember(darkTheme) { if (darkTheme) buildLcDarkColorScheme() else buildLcLightColorScheme() }
      }
      darkTheme -> remember(accentArgb) { buildTintedDarkColorScheme(Color(accentArgb.toInt())) }
      else -> remember(accentArgb) { buildTintedLightColorScheme(Color(accentArgb.toInt())) }
    }

  val effectiveAccent =
    if (designMode == LawncherDesignMode.ALTERNATIVE) Color(if (darkTheme) LcPalette.Lime else LcPalette.LimeOnLight)
    else Color(accentArgb.toInt())

  val tokens = remember(effectiveAccent, darkTheme) { LawncherTokens.forAccent(effectiveAccent, darkTheme) }

  val lawncherColors =
    remember(designMode, darkTheme, colorScheme, tokens) {
      val base = if (darkTheme) LawncherColors.dark() else LawncherColors.light()
      if (designMode == LawncherDesignMode.ALTERNATIVE) {
        base
      } else {
        base.copy(
          bg = colorScheme.background,
          card = colorScheme.surfaceContainer,
          cardHigh = colorScheme.surfaceContainerHigh,
          ink = colorScheme.onSurface,
          muted = colorScheme.onSurfaceVariant,
          hairline = tokens.hairline,
        )
      }
    }

  CompositionLocalProvider(
    LocalLawncherDesignMode provides designMode,
    LocalLawncher provides tokens,
    LocalLawncherColors provides lawncherColors,
  ) {
    MaterialTheme(
      colorScheme = colorScheme,
      typography = RapidsTypography,
      content = content,
    )
  }
}
