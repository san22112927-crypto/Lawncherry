package com.example.ui.screens.customize

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.preferences.ThemeJsonCodec
import com.example.model.LauncherUiSurface
import com.example.model.LawncherDesignMode
import com.example.model.ModularTheme
import com.example.ui.components.HomeClockView
import com.example.ui.components.HomeSurfaceStage
import com.example.ui.components.LcCard
import com.example.ui.components.LcPillButton
import com.example.ui.components.LcTone
import com.example.ui.components.WallpaperCanvas
import com.example.ui.theme.GlassSurface
import com.example.ui.theme.LcShapes
import com.example.ui.theme.LocalLawncher
import com.example.ui.theme.LocalLawncherDesignMode
import com.example.ui.theme.glass
import com.example.ui.theme.lawncher
import com.example.viewmodel.LauncherUiState
import com.example.viewmodel.LauncherViewModel

@Composable
fun UiSurfacesStudioScreen(
  state: LauncherUiState,
  viewModel: LauncherViewModel,
  onBack: () -> Unit,
) {
  val clipboard = LocalClipboardManager.current
  val currentSurface = state.settings.uiSurface
  val activeDesignMode = state.settings.general.designMode
  val isLc = LocalLawncherDesignMode.current == LawncherDesignMode.ALTERNATIVE
  val lc = MaterialTheme.lawncher
  val tokens = LocalLawncher.current

  var previewSurface by remember(currentSurface) { mutableStateOf(currentSurface) }
  var previewW by remember { mutableIntStateOf(300) }
  var previewH by remember { mutableIntStateOf(250) }

  StudioScaffold(
    title = "Built-in UIs (2)",
    onBack = onBack,
    scrollable = false,
    actions = {
      IconButton(
        onClick = {
          val snapshot =
            ModularTheme(
              id = "surface_${previewSurface.name.lowercase()}",
              name = previewSurface.displayName,
              description = previewSurface.tagline,
              uiSurface = previewSurface,
              clock = state.settings.clock,
              appList = state.settings.appList,
              widgetDashboard = state.settings.widgetDashboard,
              alphabetNav = state.settings.alphabetNav,
              wallpaper = state.settings.wallpaper,
              floatingButton = state.settings.floatingButton,
              musicPlayer = state.settings.musicPlayer,
            )
          clipboard.setText(AnnotatedString(ThemeJsonCodec.encode(snapshot)))
          viewModel.showStatus("Copied ${previewSurface.displayName} snapshot to clipboard")
        },
      ) {
        Icon(Icons.Rounded.Share, contentDescription = "Share active UI snapshot")
      }
    },
  ) {
    LazyColumn(
      modifier = Modifier.fillMaxSize().testTag("ui_surfaces_grid"),
      verticalArrangement = Arrangement.spacedBy(12.dp),
      contentPadding = PaddingValues(bottom = 28.dp),
    ) {
      item(key = "built_in_design_mode_selector") {
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
          LawncherDesignMode.entries.forEach { mode ->
            val selected = mode == activeDesignMode
            val modeAccent = if (mode == LawncherDesignMode.GLASS) tokens.accent else lc.lime
            val cardShape = if (isLc) LcShapes.CardSmall else RoundedCornerShape(18.dp)
            Column(
              modifier =
                Modifier.weight(1f)
                  .defaultMinSize(minHeight = 56.dp)
                  .then(
                    if (isLc) {
                      Modifier.clip(cardShape)
                        .background(if (selected) lc.cardHigh else lc.card)
                        .border(if (selected) 2.dp else 1.dp, if (selected) modeAccent else lc.hairline, cardShape)
                    } else {
                      Modifier.glass(raised = selected, selected = selected, radius = 18.dp)
                        .clip(cardShape)
                    }
                  )
                  .clickable(role = Role.Button) {
                    previewSurface = mode.toUiSurface()
                    viewModel.setDesignMode(mode)
                  }
                  .padding(horizontal = 12.dp, vertical = 10.dp)
                  .testTag("design_mode_${mode.name}"),
              verticalArrangement = Arrangement.spacedBy(2.dp),
            ) {
              Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
              ) {
                Row(
                  verticalAlignment = Alignment.CenterVertically,
                  horizontalArrangement = Arrangement.spacedBy(6.dp),
                ) {
                  Box(
                    modifier =
                      Modifier.size(10.dp)
                        .clip(CircleShape)
                        .background(modeAccent)
                  )
                  Text(
                    text = mode.displayName,
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                  )
                }
                if (selected) {
                  Icon(
                    Icons.Rounded.CheckCircle,
                    contentDescription = "Active design system",
                    tint = modeAccent,
                    modifier = Modifier.size(16.dp),
                  )
                }
              }
              Text(
                text = if (mode == LawncherDesignMode.GLASS) "Default glass UI" else "Alternative studio UI",
                style = MaterialTheme.typography.labelSmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
              )
            }
          }
        }
      }

      item(key = "live_surface_preview") {
        val previewContent: @Composable ColumnScope.() -> Unit = {
          Box(
            modifier =
              Modifier.fillMaxWidth()
                .height(250.dp)
                .clip(if (isLc) LcShapes.CardSmall else RoundedCornerShape(18.dp))
                .border(
                  1.dp,
                  if (isLc) lc.hairline else Color.White.copy(alpha = 0.16f),
                  if (isLc) LcShapes.CardSmall else RoundedCornerShape(18.dp),
                )
                .onSizeChanged {
                  previewW = it.width
                  previewH = it.height
                },
          ) {
            WallpaperCanvas(
              wallpaper = state.settings.wallpaper,
              clock = state.settings.clock,
              clockTemporarilyHidden = false,
              pauseAnimations = true,
            ) {
              HomeClockView(
                settings = state.settings.clock.copy(sizeSp = (state.settings.clock.sizeSp * 0.45f).coerceIn(14f, 32f)),
                containerWidthPx = previewW,
                containerHeightPx = previewH,
              )
            }
            HomeSurfaceStage(
              surface = previewSurface,
              settings = state.settings.copy(uiSurface = previewSurface),
              apps = state.visibleApps.take(8),
              playback = state.playbackState,
              onGetCachedIcon = { appItem -> viewModel.getCachedAppIcon(appItem) },
              onLaunchApp = {},
              onOpenAppList = {},
              onOpenLeftWidgets = {},
              onOpenCustomize = {},
              onOpenUiSwitcher = {},
              isPreview = true,
            )
            Surface(
              shape = CircleShape,
              color = if (previewSurface == LauncherUiSurface.ALTERNATIVE_UI) lc.lime else Color(0xCC06080D),
              modifier = Modifier.align(Alignment.TopStart).padding(8.dp),
            ) {
              Text(
                text =
                  if (previewSurface == currentSurface) "Active • ${previewSurface.displayName}"
                  else "Previewing • ${previewSurface.displayName}",
                color = if (previewSurface == LauncherUiSurface.ALTERNATIVE_UI) lc.inkOnAccent else Color.White,
                fontSize = 11.sp,
                fontWeight = FontWeight.SemiBold,
                modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
              )
            }
          }

          Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
            if (isLc) {
              LcPillButton(
                text = "Apply",
                onClick = { viewModel.setUiSurface(previewSurface) },
                enabled = previewSurface != currentSurface,
                tone = LcTone.Lime,
                modifier = Modifier.weight(1f).testTag("ui_surface_apply_btn"),
              )
              LcPillButton(
                text = "Cancel",
                onClick = { previewSurface = currentSurface },
                enabled = previewSurface != currentSurface,
                tone = LcTone.Surface,
                modifier = Modifier.weight(1f).testTag("ui_surface_cancel_btn"),
              )
              LcPillButton(
                text = "Reset",
                onClick = {
                  previewSurface = LauncherUiSurface.GLASS_UI
                  viewModel.setUiSurface(LauncherUiSurface.GLASS_UI)
                },
                tone = LcTone.Surface,
                modifier = Modifier.weight(1f).testTag("ui_surface_reset_btn"),
              )
            } else {
              Button(
                enabled = previewSurface != currentSurface,
                onClick = { viewModel.setUiSurface(previewSurface) },
                modifier = Modifier.weight(1f).defaultMinSize(minHeight = 48.dp).testTag("ui_surface_apply_btn"),
              ) {
                Text("Apply")
              }
              OutlinedButton(
                enabled = previewSurface != currentSurface,
                onClick = { previewSurface = currentSurface },
                modifier = Modifier.weight(1f).defaultMinSize(minHeight = 48.dp).testTag("ui_surface_cancel_btn"),
              ) {
                Text("Cancel")
              }
              OutlinedButton(
                onClick = {
                  previewSurface = LauncherUiSurface.GLASS_UI
                  viewModel.setUiSurface(LauncherUiSurface.GLASS_UI)
                },
                modifier = Modifier.weight(1f).defaultMinSize(minHeight = 48.dp).testTag("ui_surface_reset_btn"),
              ) {
                Text("Reset")
              }
            }
          }
        }

        if (isLc) {
          LcCard(
            modifier = Modifier.fillMaxWidth().testTag("ui_surface_live_preview"),
            tone = LcTone.Surface,
            contentPadding = 14.dp,
          ) {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp), content = previewContent)
          }
        } else {
          GlassSurface(
            modifier = Modifier.fillMaxWidth().testTag("ui_surface_live_preview"),
            raised = true,
            radius = 24.dp,
            contentPadding = PaddingValues(14.dp),
          ) {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp), content = previewContent)
          }
        }
      }

      item(key = "surface_intro") {
        val introBody: @Composable ColumnScope.() -> Unit = {
          Text(
            text = "Two Complete Launcher Systems",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onSurface,
          )
          Text(
            text = "Glass UI (default) and Alternative UI rebuild every screen, drawer, card, button, widget frame, and settings studio while keeping your clock, fonts, custom icons, and placed widgets intact.",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
          )
        }
        if (isLc) {
          LcCard(modifier = Modifier.fillMaxWidth(), tone = LcTone.Surface, contentPadding = 16.dp) {
            Column(verticalArrangement = Arrangement.spacedBy(6.dp), content = introBody)
          }
        } else {
          GlassSurface(modifier = Modifier.fillMaxWidth(), radius = 22.dp, contentPadding = PaddingValues(16.dp)) {
            Column(verticalArrangement = Arrangement.spacedBy(6.dp), content = introBody)
          }
        }
      }

      item(key = "two_ui_cards") {
        Row(
          modifier = Modifier.fillMaxWidth(),
          horizontalArrangement = Arrangement.spacedBy(10.dp),
        ) {
          LauncherUiSurface.entries.forEach { preset ->
            UiSurfaceGridCard(
              preset = preset,
              isSelected = previewSurface == preset,
              isActive = currentSurface == preset,
              isLcTheme = isLc,
              onSelect = { previewSurface = preset },
              modifier = Modifier.weight(1f),
            )
          }
        }
      }
    }
  }
}

@Composable
private fun UiSurfaceGridCard(
  preset: LauncherUiSurface,
  isSelected: Boolean,
  isActive: Boolean,
  isLcTheme: Boolean,
  onSelect: () -> Unit,
  modifier: Modifier = Modifier,
) {
  val isAlt = preset == LauncherUiSurface.ALTERNATIVE_UI
  val stageBg = if (isAlt) Color(0xFF141517) else Color(0xFF0E1015)
  val stageAccent = if (isAlt) Color(0xFFC5F135) else Color(0xFFFF5A14)
  val stageFg = Color.White
  val cardShape = if (isLcTheme) LcShapes.Card else RoundedCornerShape(20.dp)
  val lc = MaterialTheme.lawncher
  val tokens = LocalLawncher.current

  val cardMod =
    modifier
      .then(
        if (isLcTheme) {
          Modifier.clip(cardShape)
            .background(if (isSelected) lc.cardHigh else lc.card)
            .border(
              width = if (isSelected) 2.dp else 1.dp,
              color = if (isSelected) stageAccent else lc.hairline,
              shape = cardShape,
            )
        } else {
          Modifier.glass(raised = isSelected, selected = isSelected, radius = 20.dp)
            .clip(cardShape)
        }
      )
      .clickable(role = Role.Button, onClick = onSelect)
      .testTag("ui_surface_card_${preset.name}")

  Box(modifier = cardMod) {
    Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
      Box(
        modifier =
          Modifier.fillMaxWidth()
            .height(82.dp)
            .clip(RoundedCornerShape(14.dp))
            .background(Brush.verticalGradient(listOf(stageBg, stageBg.copy(alpha = 0.88f))))
            .border(1.dp, stageAccent.copy(alpha = 0.50f), RoundedCornerShape(14.dp))
            .padding(8.dp),
      ) {
        Box(
          modifier =
            Modifier.align(Alignment.TopStart)
              .size(width = 40.dp, height = 9.dp)
              .clip(CircleShape)
              .background(stageAccent)
        )
        Row(
          modifier = Modifier.align(Alignment.BottomStart).fillMaxWidth(),
          horizontalArrangement = Arrangement.spacedBy(5.dp),
        ) {
          repeat(3) { idx ->
            Box(
              modifier =
                Modifier.weight(if (idx == 0) 1.5f else 1f)
                  .height(if (idx == 0) 28.dp else 20.dp)
                  .clip(RoundedCornerShape(if (isAlt) 8.dp else 6.dp))
                  .background(stageFg.copy(alpha = if (idx == 0) 0.22f else 0.12f))
                  .border(0.75.dp, stageAccent.copy(alpha = 0.45f), RoundedCornerShape(if (isAlt) 8.dp else 6.dp))
            )
          }
        }
        if (isSelected) {
          Icon(
            Icons.Rounded.CheckCircle,
            contentDescription = "Selected interface",
            tint = stageAccent,
            modifier = Modifier.align(Alignment.TopEnd).size(18.dp),
          )
        }
      }

      Text(
        text = preset.displayName,
        style = MaterialTheme.typography.titleSmall,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.onSurface,
        maxLines = 1,
        overflow = TextOverflow.Ellipsis,
      )
      Text(
        text = preset.tagline,
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        maxLines = 2,
        overflow = TextOverflow.Ellipsis,
      )
      Surface(
        shape = CircleShape,
        color = if (isActive) stageAccent.copy(alpha = 0.20f) else if (isLcTheme) lc.cardHigh else tokens.accent.copy(alpha = 0.14f),
      ) {
        Text(
          text = if (isActive) "Active • ${preset.category}" else preset.category,
          style = MaterialTheme.typography.labelSmall,
          color = if (isActive) stageAccent else MaterialTheme.colorScheme.primary,
          modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp),
          maxLines = 1,
          overflow = TextOverflow.Ellipsis,
        )
      }
    }
  }
}
