package com.example.ui.studio

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CutCornerShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.LauncherFont
import com.example.ui.theme.toFontFamily
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

fun studioShape(radiusDp: Float, cardLayout: StudioCardLayout = StudioCardLayout.STANDARD): Shape =
  when (cardLayout) {
    StudioCardLayout.CHAMFER -> CutCornerShape(radiusDp.coerceIn(6f, 16f).dp)
    StudioCardLayout.EDITORIAL_RULED -> RoundedCornerShape(0.dp)
    else -> RoundedCornerShape(radiusDp.coerceIn(0f, 36f).dp)
  }

fun studioFontFamily(name: String): FontFamily =
  LauncherFont.entries.firstOrNull { it.name == name }?.toFontFamily() ?: FontFamily.SansSerif

/**
 * Lightweight, Redmi Note 9S-friendly surface gradient brush avoiding expensive
 * real-time RenderEffect blur passes on mid-range GPUs.
 */
fun studioBackgroundBrush(config: ModularStudioConfig): Brush {
  val bg = config.background
  val base = bg.baseColorArgb.toStudioColor().copy(alpha = bg.opacity.coerceIn(0.65f, 1f))
  val sec = bg.secondaryColorArgb.toStudioColor().copy(alpha = bg.opacity.coerceIn(0.70f, 1f))
  val acc = bg.accentTintArgb.toStudioColor().copy(alpha = 0.14f)
  return when (bg.mode) {
    StudioBgMode.GRADIENT, StudioBgMode.DUOTONE -> Brush.linearGradient(listOf(base, sec))
    StudioBgMode.RADIAL_GLOW, StudioBgMode.GLASS -> Brush.verticalGradient(listOf(acc, base, sec))
    StudioBgMode.LAYERED -> Brush.verticalGradient(listOf(base, sec, base))
    StudioBgMode.SPLIT_TONE -> Brush.horizontalGradient(listOf(base, base, sec))
    else -> Brush.verticalGradient(listOf(base, base))
  }
}

@Composable
fun ModularStudioCard(
  config: ModularStudioConfig,
  modifier: Modifier = Modifier,
  elevated: Boolean = false,
  onClick: (() -> Unit)? = null,
  content: @Composable ColumnScope.() -> Unit,
) {
  val card = config.card
  val shape = studioShape(card.cornerRadiusDp.coerceAtMost(config.shape.cardRadiusDp + 8f), card.layout)
  val fillColor = (if (elevated) card.elevatedColorArgb else card.fillColorArgb)
    .toStudioColor()
    .copy(alpha = if (card.layout == StudioCardLayout.MINIMAL_OPEN) card.opacity * 0.45f else card.opacity)
  val borderStroke =
    if (card.borderWidthDp > 0f && card.layout != StudioCardLayout.MINIMAL_OPEN) {
      BorderStroke(card.borderWidthDp.dp, card.borderColorArgb.toStudioColor())
    } else null
  val elevationDp =
    if (card.layout == StudioCardLayout.MINIMAL_OPEN || card.layout == StudioCardLayout.EDITORIAL_RULED) 0.dp
    else (config.effects.shadowIntensity * 6f).dp

  val clickableMod = if (onClick != null) Modifier.clickable(onClick = onClick) else Modifier

  Surface(
    shape = shape,
    color = fillColor,
    border = borderStroke,
    modifier = modifier
      .then(if (elevationDp > 0.dp) Modifier.shadow(elevationDp, shape, clip = false) else Modifier)
      .clip(shape)
      .then(clickableMod),
  ) {
    Column(
      modifier = Modifier
        .fillMaxWidth()
        .then(
          if (card.layout == StudioCardLayout.NOTCH) {
            Modifier.background(
              Brush.verticalGradient(
                colorStops = arrayOf(
                  0.0f to config.button.fillColorArgb.toStudioColor(),
                  0.03f to Color.Transparent,
                )
              )
            )
          } else Modifier
        )
        .padding((card.paddingDp * config.shape.spacingScale).coerceIn(8f, 24f).dp),
      content = content,
    )
  }
}

@Composable
fun ModularStudioButton(
  text: String,
  config: ModularStudioConfig,
  onClick: () -> Unit,
  modifier: Modifier = Modifier,
  primary: Boolean = true,
) {
  val b = config.button
  val shape = RoundedCornerShape(b.cornerRadiusDp.coerceIn(0f, 999f).dp)
  val bg = when {
    !primary -> config.card.elevatedColorArgb.toStudioColor()
    b.variant == StudioButtonVariant.OUTLINED || b.variant == StudioButtonVariant.SHARP_TAB || b.variant == StudioButtonVariant.GHOST || b.variant == StudioButtonVariant.UNDERLINE -> Color.Transparent
    b.variant == StudioButtonVariant.TONAL -> b.fillColorArgb.toStudioColor().copy(alpha = 0.20f)
    else -> b.fillColorArgb.toStudioColor()
  }
  val ink = when {
    !primary -> config.typography.inkColorArgb.toStudioColor()
    b.variant == StudioButtonVariant.OUTLINED || b.variant == StudioButtonVariant.SHARP_TAB || b.variant == StudioButtonVariant.GHOST || b.variant == StudioButtonVariant.TONAL -> b.fillColorArgb.toStudioColor()
    b.variant == StudioButtonVariant.UNDERLINE -> config.typography.inkColorArgb.toStudioColor()
    else -> b.textColorArgb.toStudioColor()
  }
  val border = when {
    !primary -> BorderStroke(1.dp, config.card.borderColorArgb.toStudioColor())
    b.variant == StudioButtonVariant.OUTLINED || b.variant == StudioButtonVariant.SHARP_TAB -> BorderStroke(1.5.dp, b.fillColorArgb.toStudioColor())
    b.variant == StudioButtonVariant.BRUTAL_OFFSET -> BorderStroke(2.dp, config.typography.inkColorArgb.toStudioColor())
    else -> null
  }

  Surface(
    onClick = onClick,
    shape = shape,
    color = bg,
    border = border,
    modifier = modifier.heightIn(min = 38.dp),
  ) {
    Box(
      contentAlignment = Alignment.Center,
      modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp),
    ) {
      Text(
        text = if (config.typography.uppercaseHeadings) text.uppercase() else text,
        color = ink,
        fontFamily = studioFontFamily(config.typography.bodyFontName),
        fontWeight = FontWeight.SemiBold,
        fontSize = 12.sp,
        maxLines = 1,
        overflow = TextOverflow.Ellipsis,
      )
    }
  }
}

@Composable
fun ModularStudioClockBanner(
  config: ModularStudioConfig,
  modifier: Modifier = Modifier,
) {
  val c = config.clock
  val pattern = if (c.use24Hour) (if (c.showSeconds) "HH:mm:ss" else "HH:mm") else (if (c.showSeconds) "hh:mm:ss a" else "hh:mm a")
  val timeStr = remember(pattern) { SimpleDateFormat(pattern, Locale.getDefault()).format(Date()) }
  val dateStr = remember { SimpleDateFormat("EEE, MMM d", Locale.getDefault()).format(Date()) }
  val font = studioFontFamily(config.typography.displayFontName)
  val ink = c.colorArgb.toStudioColor()
  val accent = c.accentColorArgb.toStudioColor()

  val shape = studioShape(config.widget.radiusDp, config.card.layout)
  Row(
    modifier = modifier
      .fillMaxWidth()
      .clip(shape)
      .background(config.card.fillColorArgb.toStudioColor().copy(alpha = (config.card.opacity * 0.72f).coerceIn(0.35f, 0.96f)))
      .border(1.dp, config.card.borderColorArgb.toStudioColor(), shape)
      .padding(horizontal = 14.dp, vertical = 10.dp),
    horizontalArrangement = Arrangement.SpaceBetween,
    verticalAlignment = Alignment.CenterVertically,
  ) {
    Column {
      Text(
        text = timeStr,
        fontFamily = font,
        fontWeight = FontWeight.Bold,
        fontSize = (c.sizeSp * 0.72f).coerceIn(18f, 30f).sp,
        color = if (c.style == StudioClockStyle.MONO_HUD || c.style == StudioClockStyle.BRUTALIST_BOX) accent else ink,
        maxLines = 1,
      )
      if (c.showDate) {
        Text(
          text = dateStr,
          fontFamily = studioFontFamily(config.typography.bodyFontName),
          fontSize = 11.sp,
          color = config.typography.mutedColorArgb.toStudioColor(),
        )
      }
    }
    Text(
      text = StudioDesignSystems.findById(config.baseSystemId).name,
      fontSize = 10.sp,
      fontWeight = FontWeight.Medium,
      color = accent,
      maxLines = 1,
      overflow = TextOverflow.Ellipsis,
    )
  }
}
