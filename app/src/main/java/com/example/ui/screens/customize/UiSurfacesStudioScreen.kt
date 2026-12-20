package com.example.ui.screens.customize

import android.content.Intent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.preferences.ThemeJsonCodec
import com.example.model.LauncherUiSurface
import com.example.model.ModularTheme
import com.example.ui.components.HomeClockView
import com.example.ui.components.HomeSurfaceStage
import com.example.ui.components.WallpaperCanvas
import com.example.ui.theme.LocalLawncherVisuals
import com.example.ui.theme.resolveLawncherVisuals
import com.example.viewmodel.LauncherUiState
import com.example.viewmodel.LauncherViewModel

@Composable
fun UiSurfacesStudioScreen(
  state: LauncherUiState,
  viewModel: LauncherViewModel,
  onBack: () -> Unit,
) {
  val context = LocalContext.current
  val clipboard = LocalClipboardManager.current
  val visuals = LocalLawncherVisuals.current
  val currentSurface = state.settings.uiSurface
  var previewSurface by remember(currentSurface) { mutableStateOf(currentSurface) }
  var previewW by remember { mutableIntStateOf(300) }
  var previewH by remember { mutableIntStateOf(260) }
  var showImportDialog by remember { mutableStateOf(false) }

  val fileLauncher =
    rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
      if (uri != null) {
        runCatching {
          context.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
        }
        viewModel.importThemeFromDocumentUri(uri)
        showImportDialog = false
      }
    }

  StudioScaffold(
    title = "Visual Interfaces (3)",
    onBack = onBack,
    scrollable = false,
    actions = {
      IconButton(
        onClick = { showImportDialog = true },
        modifier = Modifier.testTag("ui_surface_import_btn"),
      ) {
        Icon(Icons.Rounded.FileUpload, contentDescription = "Import layout JSON")
      }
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
          viewModel.showStatus("Copied ${previewSurface.shortLabel} JSON")
        },
        modifier = Modifier.testTag("ui_surface_export_btn"),
      ) {
        Icon(Icons.Rounded.ContentCopy, contentDescription = "Copy layout JSON")
      }
    },
  ) {
    Column(
      modifier = Modifier.fillMaxSize().padding(horizontal = 16.dp),
      verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
      // Live preview frame showing the selected UI design system instantly
      Box(
        modifier =
          Modifier.fillMaxWidth()
            .height(256.dp)
            .clip(visuals.heroShape)
            .border(1.dp, visuals.borderColor, visuals.heroShape)
            .onSizeChanged {
              previewW = it.width
              previewH = it.height
            }
            .testTag("ui_surface_live_preview"),
      ) {
        WallpaperCanvas(
          wallpaper = state.settings.wallpaper,
          clock = state.settings.clock,
          clockTemporarilyHidden = false,
          pauseAnimations = true,
        ) {
          HomeClockView(
            settings = state.settings.clock.copy(sizeSp = (state.settings.clock.sizeSp * 0.56f).coerceIn(16f, 28f)),
            containerWidthPx = previewW,
            containerHeightPx = previewH,
            arrangeMode = false,
            onRepositionFinished = { _, _ -> },
          )
        }
        // Blank main-wing preview matching the real launcher: wallpaper + clock + themed quick-access button
        val previewTokens = remember(previewSurface) { resolveLawncherVisuals(previewSurface) }
        val previewBtnShape = if (previewTokens.uppercaseMicroLabels) RoundedCornerShape(12.dp) else CircleShape
        Box(
          contentAlignment = Alignment.Center,
          modifier =
            Modifier.align(Alignment.BottomEnd)
              .padding(end = 26.dp, bottom = 18.dp)
              .size(44.dp)
              .clip(previewBtnShape)
              .background(previewTokens.accentColor)
              .border(previewTokens.borderWidth, previewTokens.borderActiveColor, previewBtnShape),
        ) {
          Icon(
            imageVector = Icons.Rounded.Add,
            contentDescription = "Quick Access Button Preview",
            tint = previewTokens.onAccentColor,
            modifier = Modifier.size(20.dp),
          )
        }
        Surface(
          shape = CircleShape,
          color = Color(0xCC090B0E),
          modifier =
            Modifier.align(Alignment.TopEnd)
              .padding(12.dp)
              .border(1.dp, Color.White.copy(alpha = 0.2f), CircleShape),
        ) {
          Text(
            text = if (previewSurface == currentSurface) "ACTIVE" else "PREVIEW",
            color = Color.White,
            fontSize = 10.sp,
            fontWeight = FontWeight.Bold,
            letterSpacing = 1.sp,
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
          )
        }
      }

      Text(
        text = "Main wing stays clean with just wallpaper, clock & quick-access button. Tap anywhere, then swipe left or right within 1s to open the Left Wing.",
        color = visuals.textSecondary,
        fontSize = 12.sp,
        lineHeight = 16.sp,
      )

      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
      ) {
        Button(
          onClick = {
            viewModel.setUiSurface(previewSurface)
            viewModel.showStatus("Applied ${previewSurface.displayName}")
          },
          shape = visuals.controlShape,
          colors = ButtonDefaults.buttonColors(
            containerColor = visuals.accentColor,
            contentColor = visuals.onAccentColor,
          ),
          modifier = Modifier.weight(1f).testTag("ui_surface_apply_btn"),
        ) {
          Text("Apply", fontWeight = FontWeight.Bold)
        }
        OutlinedButton(
          onClick = {
            previewSurface = currentSurface
            onBack()
          },
          shape = visuals.controlShape,
          modifier = Modifier.testTag("ui_surface_cancel_btn"),
        ) {
          Text("Cancel")
        }
        TextButton(
          onClick = {
            previewSurface = LauncherUiSurface.HUME_GLASS
            viewModel.setUiSurface(LauncherUiSurface.HUME_GLASS)
            viewModel.showStatus("Reset to UI 1 · Hume Glass")
          },
          modifier = Modifier.testTag("ui_surface_reset_btn"),
        ) {
          Text("Reset")
        }
      }

      LazyColumn(
        modifier = Modifier.weight(1f).testTag("ui_surfaces_grid"),
        verticalArrangement = Arrangement.spacedBy(12.dp),
        contentPadding = PaddingValues(bottom = 24.dp),
      ) {
        items(LauncherUiSurface.entries, key = { it.name }) { preset ->
          val tokens = remember(preset) { resolveLawncherVisuals(preset) }
          val isActive = preset == currentSurface
          val isSelected = preset == previewSurface
          Surface(
            shape = tokens.cardShape,
            color = tokens.cardColor,
            modifier =
              Modifier.fillMaxWidth()
                .border(
                  width = if (isActive || isSelected) 2.dp else 1.dp,
                  color = if (isActive) tokens.accentColor else if (isSelected) tokens.borderActiveColor else tokens.borderColor,
                  shape = tokens.cardShape,
                )
                .clickable {
                  previewSurface = preset
                  viewModel.setUiSurface(preset)
                  viewModel.showStatus("Switched to ${preset.displayName}")
                }
                .testTag("ui_surface_card_${preset.name}"),
          ) {
            Column(
              modifier = Modifier.padding(16.dp),
              verticalArrangement = Arrangement.spacedBy(10.dp),
            ) {
              Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp),
              ) {
                // Distinct palette swatch signature
                Row(horizontalArrangement = Arrangement.spacedBy((-6).dp)) {
                  Box(
                    modifier =
                      Modifier.size(28.dp)
                        .clip(CircleShape)
                        .background(tokens.backdropColor)
                        .border(1.5.dp, Color.White.copy(alpha = 0.25f), CircleShape),
                  )
                  Box(
                    modifier =
                      Modifier.size(28.dp)
                        .clip(CircleShape)
                        .background(tokens.accentColor)
                        .border(1.5.dp, tokens.backdropColor, CircleShape),
                  )
                  Box(
                    modifier =
                      Modifier.size(28.dp)
                        .clip(CircleShape)
                        .background(tokens.secondaryAccent)
                        .border(1.5.dp, tokens.backdropColor, CircleShape),
                  )
                }
                Column(modifier = Modifier.weight(1f)) {
                  Text(
                    text = preset.displayName,
                    color = tokens.textPrimary,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                  )
                  Text(
                    text = if (preset == LauncherUiSurface.HUME_GLASS) "Default Interface" else preset.category,
                    color = tokens.accentColor,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.SemiBold,
                  )
                }
                Surface(
                  shape = tokens.controlShape,
                  color = if (isActive) tokens.accentColor else tokens.cardElevatedColor,
                  modifier = Modifier.border(1.dp, if (isActive) tokens.accentColor else tokens.borderColor, tokens.controlShape),
                ) {
                  Text(
                    text = if (isActive) "Active" else "Apply",
                    color = if (isActive) tokens.onAccentColor else tokens.textPrimary,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 7.dp),
                  )
                }
              }
              Text(
                text = preset.tagline,
                color = tokens.textSecondary,
                fontSize = 12.5.sp,
                lineHeight = 17.sp,
              )
            }
          }
        }
      }
    }
  }

  if (showImportDialog) {
    var jsonInput by remember { mutableStateOf("") }
    AlertDialog(
      onDismissRequest = { showImportDialog = false },
      title = { Text("Import Layout JSON") },
      text = {
        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
          OutlinedTextField(
            value = jsonInput,
            onValueChange = { jsonInput = it },
            label = { Text("Paste JSON configuration") },
            modifier = Modifier.fillMaxWidth().heightIn(min = 120.dp),
          )
          TextButton(onClick = { fileLauncher.launch(arrayOf("application/json", "text/*")) }) {
            Icon(Icons.Rounded.FolderOpen, contentDescription = null, modifier = Modifier.size(18.dp))
            Spacer(Modifier.width(6.dp))
            Text("Choose JSON File")
          }
        }
      },
      confirmButton = {
        TextButton(
          onClick = {
            if (jsonInput.isNotBlank()) {
              viewModel.importThemeJson(jsonInput)
              showImportDialog = false
            }
          },
        ) { Text("Import") }
      },
      dismissButton = {
        TextButton(onClick = { showImportDialog = false }) { Text("Cancel") }
      },
    )
  }
}
