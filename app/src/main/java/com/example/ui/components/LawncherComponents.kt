package com.example.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.Canvas
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.progressBarRangeInfo
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.ui.theme.LcShapes
import com.example.ui.theme.LcSpacing
import com.example.ui.theme.LawncherColors
import com.example.ui.theme.lawncher

/** Surface tones taken from the reference visual language. */
enum class LcTone { Surface, SurfaceHigh, Lime, Yellow, Coral, Mint }

@Composable
private fun LcTone.container(c: LawncherColors): Color =
  when (this) {
    LcTone.Surface -> c.card
    LcTone.SurfaceHigh -> c.cardHigh
    LcTone.Lime -> c.lime
    LcTone.Yellow -> c.yellow
    LcTone.Coral -> c.coral
    LcTone.Mint -> c.mint
  }

@Composable
private fun LcTone.content(c: LawncherColors): Color =
  when (this) {
    LcTone.Surface,
    LcTone.SurfaceHigh -> c.ink
    else -> c.inkOnAccent
  }

/** Rounded card. Pass [onClick] to make it a button-role clickable surface. */
@Composable
fun LcCard(
  modifier: Modifier = Modifier,
  tone: LcTone = LcTone.Surface,
  onClick: (() -> Unit)? = null,
  contentPadding: Dp = LcSpacing.lg,
  content: @Composable ColumnScope.() -> Unit,
) {
  val c = MaterialTheme.lawncher
  val base =
    modifier
      .clip(LcShapes.Card)
      .background(tone.container(c))
      .let {
        if (tone == LcTone.Surface || tone == LcTone.SurfaceHigh) {
          it.border(BorderStroke(1.dp, c.hairline), LcShapes.Card)
        } else it
      }
      .let { if (onClick != null) it.clickable(role = Role.Button, onClick = onClick) else it }
  Column(modifier = base.padding(contentPadding), content = content)
}

/** Full pill button; minimum 48dp tall for touch accessibility. */
@Composable
fun LcPillButton(
  text: String,
  onClick: () -> Unit,
  modifier: Modifier = Modifier,
  tone: LcTone = LcTone.Lime,
  enabled: Boolean = true,
  leadingIcon: ImageVector? = null,
) {
  val c = MaterialTheme.lawncher
  val bg = if (enabled) tone.container(c) else c.cardHigh
  val fg = if (enabled) tone.content(c) else c.muted
  Row(
    modifier =
      modifier
        .defaultMinSize(minHeight = LcSpacing.minTouch)
        .clip(LcShapes.Pill)
        .background(bg)
        .clickable(enabled = enabled, role = Role.Button, onClick = onClick)
        .padding(horizontal = 20.dp, vertical = 10.dp),
    horizontalArrangement = Arrangement.Center,
    verticalAlignment = Alignment.CenterVertically,
  ) {
    if (leadingIcon != null) {
      Icon(leadingIcon, contentDescription = null, tint = fg, modifier = Modifier.size(18.dp))
      Box(Modifier.size(8.dp))
    }
    Text(text = text, color = fg, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
  }
}

/** Status / filter chip (pill). Touch area is at least 48dp tall when [onClick] is set. */
@Composable
fun LcChip(
  text: String,
  modifier: Modifier = Modifier,
  selected: Boolean = false,
  tone: LcTone = LcTone.Lime,
  leadingIcon: ImageVector? = null,
  onClick: (() -> Unit)? = null,
) {
  val c = MaterialTheme.lawncher
  val bg = if (selected) tone.container(c) else c.card
  val fg = if (selected) tone.content(c) else c.ink
  val clickable =
    if (onClick != null) {
      modifier.defaultMinSize(minHeight = LcSpacing.minTouch)
    } else modifier
  Row(
    modifier =
      clickable
        .clip(LcShapes.Pill)
        .background(bg)
        .border(BorderStroke(1.dp, if (selected) Color.Transparent else c.hairline), LcShapes.Pill)
        .let { if (onClick != null) it.clickable(role = Role.Button, onClick = onClick) else it }
        .padding(horizontal = 14.dp, vertical = 8.dp),
    verticalAlignment = Alignment.CenterVertically,
    horizontalArrangement = Arrangement.Center,
  ) {
    if (leadingIcon != null) {
      Icon(leadingIcon, contentDescription = null, tint = fg, modifier = Modifier.size(16.dp))
      Box(Modifier.size(6.dp))
    }
    Text(text = text, color = fg, style = MaterialTheme.typography.labelMedium)
  }
}

/** Circular progress ring (0f..1f) with optional centre content. */
@Composable
fun LcProgressRing(
  progress: Float,
  modifier: Modifier = Modifier,
  size: Dp = 72.dp,
  strokeWidth: Dp = 8.dp,
  colors: List<Color> = listOf(MaterialTheme.lawncher.lime, MaterialTheme.lawncher.yellow),
  trackColor: Color = MaterialTheme.lawncher.cardHigh,
  description: String = "Progress",
  center: @Composable () -> Unit = {},
) {
  val p = progress.coerceIn(0f, 1f)
  val brushColors = if (colors.size >= 2) colors else listOf(colors.firstOrNull() ?: Color.White, colors.firstOrNull() ?: Color.White)
  Box(
    modifier =
      modifier
        .size(size)
        .semantics {
          contentDescription = "$description ${(p * 100).toInt()} percent"
          progressBarRangeInfo = ProgressBarRangeInfo(p, 0f..1f)
        },
    contentAlignment = Alignment.Center,
  ) {
    Canvas(Modifier.size(size)) {
      val sw = strokeWidth.toPx()
      val inset = sw / 2f
      val arcSize = Size(this.size.width - sw, this.size.height - sw)
      val topLeft = Offset(inset, inset)
      drawArc(
        color = trackColor,
        startAngle = -90f,
        sweepAngle = 360f,
        useCenter = false,
        topLeft = topLeft,
        size = arcSize,
        style = Stroke(width = sw, cap = StrokeCap.Round),
      )
      if (p > 0f) {
        drawArc(
          brush = Brush.sweepGradient(brushColors, center = Offset(this.size.width / 2f, this.size.height / 2f)),
          startAngle = -90f,
          sweepAngle = 360f * p,
          useCenter = false,
          topLeft = topLeft,
          size = arcSize,
          style = Stroke(width = sw, cap = StrokeCap.Round),
        )
      }
    }
    center()
  }
}

/** Section heading with optional trailing action text. */
@Composable
fun LcSectionTitle(title: String, modifier: Modifier = Modifier, trailing: @Composable () -> Unit = {}) {
  Row(
    modifier = modifier.padding(vertical = LcSpacing.sm),
    verticalAlignment = Alignment.CenterVertically,
    horizontalArrangement = Arrangement.SpaceBetween,
  ) {
    Text(
      text = title,
      color = MaterialTheme.lawncher.ink,
      style = MaterialTheme.typography.titleLarge,
    )
    trailing()
  }
}
