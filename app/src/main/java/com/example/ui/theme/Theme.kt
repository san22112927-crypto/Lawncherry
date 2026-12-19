package com.example.ui.theme

import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.ColorScheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.remember
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.example.model.LauncherUiSurface

private fun buildVisualColorScheme(visuals: LawncherVisualTokens): ColorScheme =
  darkColorScheme(
    primary = visuals.accentColor,
    onPrimary = visuals.onAccentColor,
    primaryContainer = visuals.cardElevatedColor,
    onPrimaryContainer = visuals.textPrimary,
    secondary = visuals.secondaryAccent,
    onSecondary = visuals.onSecondaryAccent,
    secondaryContainer = visuals.cardColor,
    onSecondaryContainer = visuals.textPrimary,
    tertiary = visuals.alertColor,
    onTertiary = Color(0xFF140B0A),
    background = visuals.backdropColor,
    onBackground = visuals.textPrimary,
    surface = visuals.cardColor,
    onSurface = visuals.textPrimary,
    surfaceVariant = visuals.cardElevatedColor,
    onSurfaceVariant = visuals.textSecondary,
    surfaceContainerLowest = visuals.backdropColor,
    surfaceContainerLow = visuals.cardColor,
    surfaceContainer = visuals.cardColor,
    surfaceContainerHigh = visuals.cardElevatedColor,
    surfaceContainerHighest = visuals.cardElevatedColor,
    outline = visuals.borderColor,
    outlineVariant = visuals.borderColor.copy(alpha = 0.55f),
    error = visuals.alertColor,
  )

private fun buildVisualShapes(visuals: LawncherVisualTokens): Shapes =
  Shapes(
    small = RoundedCornerShape(visuals.controlCornerRadius.coerceAtMost(14.dp)),
    medium = RoundedCornerShape(visuals.cardCornerRadius.coerceAtMost(20.dp)),
    large = RoundedCornerShape(visuals.cardCornerRadius),
    extraLarge = RoundedCornerShape(visuals.heroCornerRadius),
  )

@Composable
fun RapidsLauncherTheme(
  darkTheme: Boolean = isSystemInDarkTheme(),
  dynamicColor: Boolean = false,
  accentArgb: Long = 0xFFFF5A14L,
  uiSurface: LauncherUiSurface = LauncherUiSurface.HUME_GLASS,
  content: @Composable () -> Unit,
) {
  val visuals = remember(uiSurface) { resolveLawncherVisuals(uiSurface) }
  val colorScheme =
    when {
      dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
        val context = LocalContext.current
        if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
      }
      else -> remember(visuals) { buildVisualColorScheme(visuals) }
    }
  val shapes = remember(visuals) { buildVisualShapes(visuals) }

  CompositionLocalProvider(LocalLawncherVisuals provides visuals) {
    MaterialTheme(
      colorScheme = colorScheme,
      typography = RapidsTypography,
      shapes = shapes,
      content = content,
    )
  }
}
