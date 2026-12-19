package com.example.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.*
import com.example.ui.theme.GlassSurface
import com.example.ui.theme.LcShapes
import com.example.ui.theme.LocalLawncher
import com.example.ui.theme.glass
import com.example.ui.theme.lawncher

/**
 * Clean dual-system home stage replacing all 15 legacy console/OS surfaces.
 * On the live HomeScreen, the wallpaper remains uncluttered and unobstructed so
 * global 1-second tap-then-swipe gestures work anywhere. In preview mode (inside
 * Built-in UIs studio), it displays an authentic live card & status preview of
 * either Glass UI (Ember Glass) or Alternative UI (Lc Studio).
 */
@Composable
fun HomeSurfaceStage(
  surface: LauncherUiSurface,
  settings: LauncherSettings,
  apps: List<InstalledApp>,
  playback: MediaPlaybackState,
  onGetCachedIcon: (InstalledApp) -> ImageBitmap?,
  onLaunchApp: (InstalledApp) -> Unit,
  onOpenAppList: () -> Unit,
  onOpenLeftWidgets: () -> Unit,
  onOpenCustomize: () -> Unit,
  onOpenUiSwitcher: () -> Unit,
  isPreview: Boolean = false,
  modifier: Modifier = Modifier,
) {
  if (!isPreview) return

  val isAlt = surface == LauncherUiSurface.ALTERNATIVE_UI
  val lc = MaterialTheme.lawncher
  val tokens = LocalLawncher.current
  val accent = if (isAlt) lc.lime else tokens.accent

  Box(
    modifier =
      modifier
        .fillMaxSize()
        .padding(12.dp)
        .testTag("home_surface_stage_${surface.name}"),
  ) {
    // Top status pill row matching the active interface
    Row(
      modifier = Modifier.align(Alignment.TopEnd),
      horizontalArrangement = Arrangement.spacedBy(6.dp),
      verticalAlignment = Alignment.CenterVertically,
    ) {
      if (isAlt) {
        LcChip(text = "Sat 19", selected = false, leadingIcon = Icons.Rounded.CalendarToday)
        LcChip(text = "86%", selected = true, tone = LcTone.Lime, leadingIcon = Icons.Rounded.BatteryFull)
      } else {
        Row(
          modifier =
            Modifier.background(Color.Black.copy(alpha = 0.42f), CircleShape)
              .border(1.dp, Color.White.copy(alpha = 0.16f), CircleShape)
              .padding(horizontal = 9.dp, vertical = 4.dp),
          verticalAlignment = Alignment.CenterVertically,
          horizontalArrangement = Arrangement.spacedBy(4.dp),
        ) {
          Icon(Icons.Rounded.CalendarToday, contentDescription = null, tint = Color.White.copy(alpha = 0.8f), modifier = Modifier.size(12.dp))
          Text("Sat 19", color = Color.White, fontSize = 10.sp, fontWeight = FontWeight.Medium)
        }
        Row(
          modifier =
            Modifier.background(Color.Black.copy(alpha = 0.42f), CircleShape)
              .border(1.dp, accent.copy(alpha = 0.45f), CircleShape)
              .padding(horizontal = 9.dp, vertical = 4.dp),
          verticalAlignment = Alignment.CenterVertically,
          horizontalArrangement = Arrangement.spacedBy(4.dp),
        ) {
          Icon(Icons.Rounded.BatteryFull, contentDescription = null, tint = accent, modifier = Modifier.size(12.dp))
          Text("86%", color = Color.White, fontSize = 10.sp, fontWeight = FontWeight.Medium)
        }
      }
    }

    // Bottom preview card demonstrating real Glass UI vs Alternative UI surface styling
    Column(
      modifier = Modifier.align(Alignment.BottomCenter).fillMaxWidth(),
      verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
      val cardContent: @Composable ColumnScope.() -> Unit = {
        Row(
          modifier = Modifier.fillMaxWidth(),
          horizontalArrangement = Arrangement.SpaceBetween,
          verticalAlignment = Alignment.CenterVertically,
        ) {
          Row(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.weight(1f),
          ) {
            Box(
              modifier =
                Modifier.size(28.dp)
                  .clip(if (isAlt) LcShapes.Pill else RoundedCornerShape(10.dp))
                  .background(accent.copy(alpha = if (isAlt) 1f else 0.22f)),
              contentAlignment = Alignment.Center,
            ) {
              Icon(
                if (isAlt) Icons.Rounded.AutoAwesome else Icons.Rounded.BlurOn,
                contentDescription = null,
                tint = if (isAlt) lc.inkOnAccent else accent,
                modifier = Modifier.size(16.dp),
              )
            }
            Column {
              Text(
                text = surface.displayName,
                color = if (isAlt) lc.ink else Color.White,
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
              )
              Text(
                text = if (isAlt) "Charcoal cards • Lime pills" else "Graphite glass • Hairline rim",
                color = if (isAlt) lc.muted else Color.White.copy(alpha = 0.72f),
                fontSize = 10.sp,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
              )
            }
          }
          Box(
            modifier =
              Modifier.clip(CircleShape)
                .background(accent)
                .padding(horizontal = 10.dp, vertical = 4.dp),
          ) {
            Text(
              text = if (isAlt) "Lc" else "Glass",
              color = if (isAlt) lc.inkOnAccent else tokens.onAccent,
              fontSize = 10.sp,
              fontWeight = FontWeight.Bold,
            )
          }
        }
      }

      if (isAlt) {
        LcCard(
          modifier = Modifier.fillMaxWidth().clickable(role = Role.Button, onClick = onOpenUiSwitcher),
          tone = LcTone.Surface,
          contentPadding = 12.dp,
          content = cardContent,
        )
      } else {
        GlassSurface(
          modifier = Modifier.fillMaxWidth(),
          raised = true,
          radius = 20.dp,
          contentPadding = PaddingValues(12.dp),
          onClick = onOpenUiSwitcher,
          content = cardContent,
        )
      }

      // Quick gesture hint row
      Row(
        modifier =
          Modifier.fillMaxWidth()
            .then(
              if (isAlt) Modifier.clip(LcShapes.Pill).background(lc.cardHigh.copy(alpha = 0.9f))
              else Modifier.clip(CircleShape).glass(radius = 20.dp)
            )
            .padding(horizontal = 12.dp, vertical = 6.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
      ) {
        Text(
          text = "Tap & swipe ↑ Widgets",
          color = if (isAlt) lc.ink else Color.White.copy(alpha = 0.85f),
          fontSize = 10.sp,
          fontWeight = FontWeight.Medium,
        )
        Text(
          text = "Tap & swipe ← Apps",
          color = if (isAlt) lc.lime else accent,
          fontSize = 10.sp,
          fontWeight = FontWeight.SemiBold,
        )
      }
    }
  }
}
