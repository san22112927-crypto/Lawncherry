package com.example.ui.theme

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.compositionLocalOf
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * "Ember Glass" design tokens. Derived from the *active theme accent* so that changing a theme
 * never touches any other independent preference (clock, widgets, wallpaper, icons...).
 * Provided once in [RapidsLauncherTheme]; read with [LocalLawncher].
 */
@Immutable
data class LawncherTokens(
  val accent: Color,
  val onAccent: Color,
  val glassTop: Color,
  val glassBottom: Color,
  val glassRaisedTop: Color,
  val glassRaisedBottom: Color,
  val hairline: Color,
  val textPrimary: Color,
  val textSecondary: Color,
) {
  companion object {
    fun forAccent(accent: Color, darkTheme: Boolean): LawncherTokens {
      // Pick whichever of white / near-black has the higher WCAG contrast against the accent.
      val l = accent.luminance()
      val ink = Color(0xFF111111)
      val onAccent = if ((l + 0.05f) / (ink.luminance() + 0.05f) > 1.05f / (l + 0.05f)) ink else Color.White
      return if (darkTheme) {
        LawncherTokens(
          accent = accent,
          onAccent = onAccent,
          glassTop = Color.White.copy(alpha = 0.08f),
          glassBottom = Color.White.copy(alpha = 0.03f),
          glassRaisedTop = Color.White.copy(alpha = 0.14f),
          glassRaisedBottom = Color.White.copy(alpha = 0.06f),
          hairline = Color.White.copy(alpha = 0.14f),
          textPrimary = Color(0xFFF5F5F4),
          textSecondary = Color.White.copy(alpha = 0.64f),
        )
      } else {
        LawncherTokens(
          accent = accent,
          onAccent = onAccent,
          glassTop = Color.White.copy(alpha = 0.78f),
          glassBottom = Color.White.copy(alpha = 0.56f),
          glassRaisedTop = Color.White.copy(alpha = 0.95f),
          glassRaisedBottom = Color.White.copy(alpha = 0.80f),
          hairline = Color.Black.copy(alpha = 0.10f),
          textPrimary = Color(0xFF0A0B0D),
          textSecondary = Color.Black.copy(alpha = 0.62f),
        )
      }
    }
  }
}

val LocalLawncher = compositionLocalOf { LawncherTokens.forAccent(Color(0xFFA8C7FA), darkTheme = true) }

object LawncherSpace {
  val sm = 8.dp
  val md = 12.dp
  val lg = 16.dp
  val xl = 20.dp
}

object LawncherRadius {
  val md = 16.dp
  val lg = 24.dp
}

/** Glass background + border as a modifier, for layouts that need their own sizing (grid tiles, chips). */
@Composable
fun Modifier.glass(
  raised: Boolean = false,
  selected: Boolean = false,
  radius: Dp = LawncherRadius.lg,
): Modifier {
  val t = LocalLawncher.current
  val shape = RoundedCornerShape(radius)
  val fill =
    if (raised) Brush.verticalGradient(listOf(t.glassRaisedTop, t.glassRaisedBottom))
    else Brush.verticalGradient(listOf(t.glassTop, t.glassBottom))
  return this
    .background(fill, shape)
    .border(BorderStroke(if (selected) 1.5.dp else 1.dp, if (selected) t.accent else t.hairline), shape)
}

/** Translucent glass card: gradient fill + hairline border (accent border when [selected]). Cheap on every API level. */
@Composable
fun GlassSurface(
  modifier: Modifier = Modifier,
  raised: Boolean = false,
  selected: Boolean = false,
  radius: Dp = LawncherRadius.lg,
  contentPadding: PaddingValues = PaddingValues(LawncherSpace.lg),
  onClick: (() -> Unit)? = null,
  content: @Composable ColumnScope.() -> Unit,
) {
  var m = modifier.glass(raised = raised, selected = selected, radius = radius)
  if (onClick != null) m = m.then(Modifier.clip(RoundedCornerShape(radius)).clickable(role = Role.Button, onClick = onClick))
  Column(modifier = m.padding(contentPadding), content = content)
}

/** Small status pill: icon + value (date, battery...). Decorative icon; the text carries the meaning. */
@Composable
fun StatChip(icon: ImageVector, text: String, modifier: Modifier = Modifier) {
  Row(
    modifier
      .background(Color.Black.copy(alpha = 0.32f), CircleShape)
      .border(1.dp, Color.White.copy(alpha = 0.16f), CircleShape)
      .padding(horizontal = 10.dp, vertical = 5.dp),
    verticalAlignment = Alignment.CenterVertically,
    horizontalArrangement = Arrangement.spacedBy(4.dp),
  ) {
    Icon(icon, contentDescription = null, tint = Color.White.copy(alpha = 0.78f), modifier = Modifier.size(14.dp))
    Text(text, color = Color.White, style = MaterialTheme.typography.labelMedium)
  }
}

/** Primary action: accent icon circle left, centred label, chevrons right. Tap to confirm. */
@Composable
fun PillCta(label: String, icon: ImageVector, onClick: () -> Unit, modifier: Modifier = Modifier) {
  val t = LocalLawncher.current
  Row(
    modifier
      .fillMaxWidth()
      .heightIn(min = 56.dp)
      .background(t.accent, CircleShape)
      .clickable(role = Role.Button, onClick = onClick)
      .padding(6.dp),
    verticalAlignment = Alignment.CenterVertically,
  ) {
    Box(
      Modifier.size(44.dp).background(Color.White.copy(alpha = 0.22f), CircleShape),
      contentAlignment = Alignment.Center,
    ) {
      Icon(icon, contentDescription = null, tint = t.onAccent, modifier = Modifier.size(22.dp))
    }
    Text(
      label,
      color = t.onAccent,
      style = MaterialTheme.typography.titleSmall,
      textAlign = TextAlign.Center,
      modifier = Modifier.weight(1f),
    )
    Text(
      "\u00BB",
      color = t.onAccent.copy(alpha = 0.8f),
      style = MaterialTheme.typography.titleMedium,
      modifier = Modifier.padding(end = 20.dp),
    )
  }
}

/** Accent switch on top of Material3 Switch (keeps TalkBack semantics + 48dp touch target). */
@Composable
fun AccentSwitch(checked: Boolean, onCheckedChange: ((Boolean) -> Unit)?, modifier: Modifier = Modifier) {
  val t = LocalLawncher.current
  Switch(
    checked = checked,
    onCheckedChange = onCheckedChange,
    modifier = modifier,
    colors =
      SwitchDefaults.colors(
        checkedThumbColor = Color.White,
        checkedTrackColor = t.accent,
        checkedBorderColor = t.accent,
        uncheckedThumbColor = t.textSecondary,
        uncheckedTrackColor = t.glassRaisedTop,
        uncheckedBorderColor = t.hairline,
      ),
  )
}

/** Dashed empty slot used for empty states and "drop here" hints in edit mode. */
@Composable
fun EmptySlot(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) {
  val t = LocalLawncher.current
  val stroke = Stroke(width = 3f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(18f, 14f)))
  Column(
    modifier
      .background(Color.Black.copy(alpha = 0.38f), RoundedCornerShape(LawncherRadius.lg))
      .drawBehind {
        drawRoundRect(
          color = Color.White.copy(alpha = 0.34f),
          cornerRadius = CornerRadius(LawncherRadius.lg.toPx()),
          style = stroke,
        )
      }
      .padding(LawncherSpace.xl),
    horizontalAlignment = Alignment.CenterHorizontally,
    verticalArrangement = Arrangement.spacedBy(LawncherSpace.md),
    content = content,
  )
}
