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
import androidx.compose.runtime.remember
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.platform.LocalContext

private fun buildTintedDarkColorScheme(accentColor: Color): ColorScheme {
  // Ensure bright legible primary tone on dark surfaces while honoring the active theme accent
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

private val RapidsLightColorScheme =
  lightColorScheme(
    primary = LightInk,
    onPrimary = LightSurface,
    primaryContainer = LightSurfaceHigh,
    onPrimaryContainer = LightInk,
    secondary = Color(0xFF059669),
    onSecondary = Color.White,
    tertiary = Color(0xFFD97706),
    onTertiary = Color.White,
    background = LightCanvas,
    onBackground = LightInk,
    surface = LightSurface,
    onSurface = LightInk,
    surfaceVariant = LightSurfaceHigh,
    onSurfaceVariant = LightMuted,
    outline = Color(0x240A0B0D),
    error = Color(0xFFE11D48),
  )

@Composable
fun RapidsLauncherTheme(
  darkTheme: Boolean = isSystemInDarkTheme(),
  dynamicColor: Boolean = false,
  accentArgb: Long = 0xFFA8C7FAL,
  content: @Composable () -> Unit,
) {
  val colorScheme =
    when {
      dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
        val context = LocalContext.current
        if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
      }
      darkTheme -> remember(accentArgb) { buildTintedDarkColorScheme(Color(accentArgb.toInt())) }
      else -> RapidsLightColorScheme
    }

  MaterialTheme(
    colorScheme = colorScheme,
    typography = RapidsTypography,
    content = content,
  )
}
