package com.example.ui.screens.customize

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProviderInfo
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.model.*
import com.example.viewmodel.LauncherUiState
import com.example.viewmodel.LauncherViewModel
import kotlin.math.roundToInt
import kotlinx.coroutines.launch

@Composable
fun WidgetsSettingsScreen(
  state: LauncherUiState,
  viewModel: LauncherViewModel,
  onBack: () -> Unit,
) {
  val context = LocalContext.current
  val providers = remember { viewModel.widgetHost.getInstalledProviders() }
  var showSystemWidgetPicker by remember { mutableStateOf(false) }
  var systemPickerAddToHome by remember { mutableStateOf(true) }
  var pairTargetWidget by remember { mutableStateOf<PlacedWidget?>(null) }

  var pendingWidgetId by remember { mutableIntStateOf(-1) }
  var pendingProvider by remember { mutableStateOf<AppWidgetProviderInfo?>(null) }
  var pendingStackGroupId by remember { mutableStateOf<String?>(null) }
  var pendingShowOnHome by remember { mutableStateOf(true) }

  val configLauncher =
    rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
      val info = pendingProvider
      val id = pendingWidgetId
      val groupId = pendingStackGroupId
      val onHome = pendingShowOnHome
      pendingProvider = null
      pendingWidgetId = -1
      pendingStackGroupId = null
      if (result.resultCode == Activity.RESULT_OK && info != null && id >= 0) {
        viewModel.saveBoundAndroidWidget(
          appWidgetId = id,
          info = info,
          stackGroupId = groupId,
          showOnHome = onHome,
        )
      } else if (id >= 0) {
        viewModel.widgetHost.deleteAllocatedWidgetId(id)
      }
    }

  val bindLauncher =
    rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
      val info = pendingProvider
      val id = pendingWidgetId
      val groupId = pendingStackGroupId
      val onHome = pendingShowOnHome
      if (result.resultCode == Activity.RESULT_OK && info != null && id >= 0) {
        val cfgIntent = viewModel.widgetHost.createConfigureIntentIfNeeded(info, id)
        if (cfgIntent != null) {
          configLauncher.launch(cfgIntent)
        } else {
          pendingProvider = null
          pendingWidgetId = -1
          pendingStackGroupId = null
          viewModel.saveBoundAndroidWidget(
            appWidgetId = id,
            info = info,
            stackGroupId = groupId,
            showOnHome = onHome,
          )
        }
      } else {
        if (id >= 0) viewModel.widgetHost.deleteAllocatedWidgetId(id)
        pendingProvider = null
        pendingWidgetId = -1
        pendingStackGroupId = null
      }
    }

  val scope = rememberCoroutineScope()
  val dash = state.settings.widgetDashboard

  StudioScaffold(title = "Widgets", onBack = onBack) {
    StudioCard(
      title = "Wallpaper Slots vs Left Horizontal Deck",
      subtitle = "The Left Panel is a clean horizontal widget deck (empty by default until you add widgets). Place widgets onto the Home Wallpaper and pair them into a slot to swipe left ↔ right in place.",
    ) {
      Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
        Button(
          onClick = {
            systemPickerAddToHome = true
            pendingStackGroupId = null
            showSystemWidgetPicker = true
          },
          modifier = Modifier.weight(1f),
        ) {
          Icon(Icons.Rounded.Add, contentDescription = null)
          Spacer(Modifier.width(6.dp))
          Text("System Widget")
        }
        FilledTonalButton(
          onClick = { viewModel.setHomeArrangeMode(true) },
          modifier = Modifier.weight(1f),
        ) {
          Icon(Icons.Rounded.OpenWith, contentDescription = null)
          Spacer(Modifier.width(6.dp))
          Text("Edit on Wallpaper")
        }
      }
    }

    StudioCard(
      title = "Widget Appearance Defaults",
      subtitle = "Global defaults for swipe dot indicators, border hairlines, corners, and card translucency",
    ) {
      LabeledSwitchRow(
        label = "Show Swipe Dots on Wallpaper Stacks",
        description = "Shows compact pill dots inside multi-widget wallpaper slots",
        checked = dash.showPageIndicator,
        onCheckedChange = { v ->
          scope.launch { viewModel.settingsRepo.updateWidgetDashboard { it.copy(showPageIndicator = v) } }
        },
      )
      LabeledSwitchRow(
        label = "Glass Border Hairlines",
        checked = dash.showCardBorders,
        onCheckedChange = { v ->
          scope.launch { viewModel.settingsRepo.updateWidgetDashboard { it.copy(showCardBorders = v) } }
        },
      )
      LabeledSliderRow(
        label = "Default Card Spacing",
        value = dash.gridSpacingDp,
        valueRange = 4f..22f,
        valueDisplay = "${dash.gridSpacingDp.roundToInt()} dp",
        onValueChange = { v ->
          scope.launch { viewModel.settingsRepo.updateWidgetDashboard { it.copy(gridSpacingDp = v) } }
        },
      )
      LabeledSliderRow(
        label = "Default Corner Radius",
        value = dash.cardCornerRadiusDp,
        valueRange = 4f..34f,
        valueDisplay = "${dash.cardCornerRadiusDp.roundToInt()} dp",
        onValueChange = { v ->
          scope.launch { viewModel.settingsRepo.updateWidgetDashboard { it.copy(cardCornerRadiusDp = v) } }
        },
      )
      LabeledSliderRow(
        label = "Left Feed Card Opacity",
        value = dash.cardAlpha * 100f,
        valueRange = 25f..100f,
        valueDisplay = "${(dash.cardAlpha * 100).roundToInt()}%",
        onValueChange = { v ->
          scope.launch { viewModel.settingsRepo.updateWidgetDashboard { it.copy(cardAlpha = v / 100f) } }
        },
      )
    }

    StudioCard(
      title = "Built-in Launcher Widgets",
      subtitle = "Add live widgets directly to your Wallpaper (for swipable slots) or Left Vertical Feed",
    ) {
      WidgetType.entries
        .filter { it != WidgetType.ANDROID_APP_WIDGET }
        .forEach { type ->
          Row(
            modifier =
              Modifier.fillMaxWidth()
                .clip(RoundedCornerShape(12.dp))
                .padding(vertical = 6.dp, horizontal = 4.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
          ) {
            Text(type.displayName, fontWeight = FontWeight.Medium, modifier = Modifier.weight(1f))
            Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
              FilledTonalButton(
                onClick = { viewModel.addBuiltInWidget(type = type, showOnHome = true) },
                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                modifier = Modifier.height(34.dp),
              ) {
                Text("Wallpaper", style = MaterialTheme.typography.labelMedium)
              }
              OutlinedButton(
                onClick = { viewModel.addBuiltInWidget(type = type, showOnHome = false) },
                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                modifier = Modifier.height(34.dp),
              ) {
                Text("Left Feed", style = MaterialTheme.typography.labelMedium)
              }
            }
          }
        }
    }

    StudioCard(title = "Active Widgets, Stacks & Shapes (${state.placedWidgets.size})") {
      if (state.placedWidgets.isEmpty()) {
        Text(
          "No widgets placed yet. Add a built-in or system widget above.",
          color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
      } else {
        state.placedWidgets.forEach { widget ->
          Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Row(
              modifier = Modifier.fillMaxWidth(),
              horizontalArrangement = Arrangement.SpaceBetween,
              verticalAlignment = Alignment.CenterVertically,
            ) {
              Column(modifier = Modifier.weight(1f)) {
                Text(widget.label.ifBlank { widget.widgetType.displayName }, fontWeight = FontWeight.SemiBold)
                val locationText =
                  when {
                    widget.showOnHome && !widget.stackGroupId.isNullOrBlank() ->
                      "Wallpaper • Swappable Stack (${widget.stackGroupId})"
                    widget.showOnHome -> "Wallpaper Slot • Single"
                    else -> "Left Vertical Feed"
                  }
                Text(
                  locationText,
                  style = MaterialTheme.typography.bodySmall,
                  color = if (widget.showOnHome) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant,
                )
              }
              Row(verticalAlignment = Alignment.CenterVertically) {
                if (!widget.stackGroupId.isNullOrBlank()) {
                  TextButton(onClick = { viewModel.unstackWidget(widget) }) { Text("Unstack") }
                }
                if (widget.showOnHome) {
                  TextButton(onClick = { pairTargetWidget = widget }) { Text("Pair +") }
                }
                IconButton(onClick = { viewModel.removePlacedWidget(widget) }) {
                  Icon(Icons.Rounded.DeleteOutline, contentDescription = "Remove widget")
                }
              }
            }

            LabeledSwitchRow(
              label = "Pin on Wallpaper (Swappable)",
              description = "Off keeps it in the vertically-scrollable Left Panel only; On lets you position, shape, and swipe between paired widgets on Wallpaper",
              checked = widget.showOnHome,
              onCheckedChange = { checked ->
                viewModel.updatePlacedWidget(widget.copy(showOnHome = checked))
              },
            )

            ChipSelectorRow(
              label = "Widget Shape",
              options = WidgetShape.entries,
              selected = widget.widgetShape,
              labelProvider = { it.displayName },
              onSelect = { sh -> viewModel.updatePlacedWidget(widget.copy(widgetShape = sh)) },
            )

            ChipSelectorRow(
              label = "Orientation",
              options = WidgetOrientation.entries,
              selected = widget.orientation,
              labelProvider = { it.displayName },
              onSelect = { orient ->
                val updated =
                  when (orient) {
                    WidgetOrientation.HORIZONTAL -> widget.copy(orientation = orient, widthFraction = 0.86f, heightDp = 128f)
                    WidgetOrientation.VERTICAL -> widget.copy(orientation = orient, widthFraction = 0.44f, heightDp = 228f)
                    WidgetOrientation.SQUARE -> widget.copy(orientation = orient, widthFraction = 0.46f, heightDp = 172f)
                  }
                viewModel.updatePlacedWidget(updated)
              },
            )

            if (widget.showOnHome) {
              LabeledSliderRow(
                label = "Wallpaper Width",
                value = widget.widthFraction * 100f,
                valueRange = 28f..96f,
                valueDisplay = "${(widget.widthFraction * 100).roundToInt()}%",
                onValueChange = { v -> viewModel.updatePlacedWidget(widget.copy(widthFraction = v / 100f)) },
              )
            }
            LabeledSliderRow(
              label = "Widget Height",
              value = widget.heightDp,
              valueRange = 68f..380f,
              valueDisplay = "${widget.heightDp.roundToInt()} dp",
              onValueChange = { v -> viewModel.updatePlacedWidget(widget.copy(heightDp = v)) },
            )
            LabeledSliderRow(
              label = "Card Opacity",
              value = widget.alpha * 100f,
              valueRange = 20f..100f,
              valueDisplay = "${(widget.alpha * 100).roundToInt()}%",
              onValueChange = { v -> viewModel.updatePlacedWidget(widget.copy(alpha = v / 100f)) },
            )
            LabeledSliderRow(
              label = "Corner Radius",
              value = widget.cornerRadiusDp,
              valueRange = 0f..36f,
              valueDisplay = "${widget.cornerRadiusDp.roundToInt()} dp",
              onValueChange = { v -> viewModel.updatePlacedWidget(widget.copy(cornerRadiusDp = v)) },
            )
            LabeledSwitchRow(
              label = "Show Translucent Card Backdrop",
              checked = widget.showCardBackground,
              onCheckedChange = { checked ->
                viewModel.updatePlacedWidget(widget.copy(showCardBackground = checked))
              },
            )
            HorizontalDivider(color = MaterialTheme.colorScheme.outline)
          }
        }
      }
      Text(
        text = "Tip: Tap 'Pair +' on any wallpaper widget to add another widget in the exact same slot, then swipe that widget left ↔ right on the Home screen.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
      )
    }
  }

  pairTargetWidget?.let { target ->
    val existingCandidates = state.placedWidgets.filter { it.id != target.id && it.stackGroupId != target.stackGroupId }
    var pairTab by remember { mutableIntStateOf(0) }
    AlertDialog(
      onDismissRequest = { pairTargetWidget = null },
      title = { Text("Pair Widget with ${target.label}") },
      text = {
        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
          Text(
            "Both widgets share one spot on your wallpaper—swipe horizontally between them.",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
          )
          Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            FilterChip(selected = pairTab == 0, onClick = { pairTab = 0 }, label = { Text("Built-in") })
            FilterChip(selected = pairTab == 1, onClick = { pairTab = 1 }, label = { Text("System") })
            if (existingCandidates.isNotEmpty()) {
              FilterChip(selected = pairTab == 2, onClick = { pairTab = 2 }, label = { Text("Existing") })
            }
          }
          LazyColumn(modifier = Modifier.height(250.dp)) {
            when (pairTab) {
              0 -> {
                items(WidgetType.entries.filter { it != WidgetType.ANDROID_APP_WIDGET }) { wType ->
                  TextButton(
                    onClick = {
                      viewModel.pairBuiltInWidgetWithSlot(target, wType)
                      pairTargetWidget = null
                    },
                    modifier = Modifier.fillMaxWidth(),
                  ) {
                    Text(wType.displayName, modifier = Modifier.weight(1f))
                    Icon(Icons.Rounded.Add, contentDescription = null, modifier = Modifier.size(16.dp))
                  }
                }
              }
              1 -> {
                items(providers, key = { it.provider.flattenToString() }) { info ->
                  val label = info.loadLabel(context.packageManager).ifBlank { info.provider.shortClassName }
                  TextButton(
                    onClick = {
                      val groupId = target.stackGroupId ?: "stack_${target.id}"
                      scope.launch {
                        if (target.stackGroupId == null) {
                          viewModel.widgetHost.updateWidgetLayout(target.copy(stackGroupId = groupId, stackOrder = 0))
                        }
                      }
                      pairTargetWidget = null
                      pendingStackGroupId = groupId
                      pendingShowOnHome = true
                      val allocatedId = viewModel.widgetHost.allocateWidgetId()
                      if (viewModel.widgetHost.tryBindWidget(allocatedId, info)) {
                        val cfg = viewModel.widgetHost.createConfigureIntentIfNeeded(info, allocatedId)
                        if (cfg != null) {
                          pendingWidgetId = allocatedId
                          pendingProvider = info
                          configLauncher.launch(cfg)
                        } else {
                          viewModel.saveBoundAndroidWidget(
                            appWidgetId = allocatedId,
                            info = info,
                            stackGroupId = groupId,
                            showOnHome = true,
                          )
                          pendingStackGroupId = null
                        }
                      } else {
                        pendingWidgetId = allocatedId
                        pendingProvider = info
                        bindLauncher.launch(viewModel.widgetHost.createBindIntent(allocatedId, info))
                      }
                    },
                    modifier = Modifier.fillMaxWidth(),
                  ) {
                    Text(label, modifier = Modifier.weight(1f))
                    Icon(Icons.Rounded.Add, contentDescription = null, modifier = Modifier.size(16.dp))
                  }
                }
              }
              else -> {
                items(existingCandidates, key = { it.id }) { candidate ->
                  TextButton(
                    onClick = {
                      viewModel.stackWidgetWithTarget(candidate, target)
                      pairTargetWidget = null
                    },
                    modifier = Modifier.fillMaxWidth(),
                  ) {
                    Text(candidate.label.ifBlank { candidate.widgetType.displayName }, modifier = Modifier.weight(1f))
                    Icon(Icons.Rounded.SwapHoriz, contentDescription = null, modifier = Modifier.size(16.dp))
                  }
                }
              }
            }
          }
        }
      },
      confirmButton = {
        TextButton(onClick = { pairTargetWidget = null }) { Text("Close") }
      },
    )
  }

  if (showSystemWidgetPicker) {
    AlertDialog(
      onDismissRequest = { showSystemWidgetPicker = false },
      title = { Text("Add System Widget") },
      text = {
        if (providers.isEmpty()) {
          Text("No third-party AppWidget providers found on this device.")
        } else {
          LazyColumn(modifier = Modifier.height(340.dp)) {
            items(providers, key = { it.provider.flattenToString() }) { info ->
              val label = info.loadLabel(context.packageManager).ifBlank { info.provider.shortClassName }
              TextButton(
                onClick = {
                  showSystemWidgetPicker = false
                  pendingShowOnHome = systemPickerAddToHome
                  val allocatedId = viewModel.widgetHost.allocateWidgetId()
                  if (viewModel.widgetHost.tryBindWidget(allocatedId, info)) {
                    val cfgIntent = viewModel.widgetHost.createConfigureIntentIfNeeded(info, allocatedId)
                    if (cfgIntent != null) {
                      pendingWidgetId = allocatedId
                      pendingProvider = info
                      configLauncher.launch(cfgIntent)
                    } else {
                      viewModel.saveBoundAndroidWidget(
                        appWidgetId = allocatedId,
                        info = info,
                        stackGroupId = pendingStackGroupId,
                        showOnHome = systemPickerAddToHome,
                      )
                      pendingStackGroupId = null
                    }
                  } else {
                    pendingWidgetId = allocatedId
                    pendingProvider = info
                    bindLauncher.launch(viewModel.widgetHost.createBindIntent(allocatedId, info))
                  }
                },
                modifier = Modifier.fillMaxWidth(),
              ) {
                Column(modifier = Modifier.weight(1f)) {
                  Text(label, fontWeight = FontWeight.Medium)
                  Text(
                    info.provider.packageName,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                  )
                }
              }
            }
          }
        }
      },
      confirmButton = {
        TextButton(onClick = { showSystemWidgetPicker = false }) { Text("Cancel") }
      },
    )
  }
}

@Composable
fun MusicPlayerSettingsScreen(
  state: LauncherUiState,
  viewModel: LauncherViewModel,
  onBack: () -> Unit,
) {
  val scope = rememberCoroutineScope()
  val cfg = state.settings.musicPlayer

  StudioScaffold(title = "Music Player", onBack = onBack) {
    StudioCard(
      title = "Universal MediaSession Player",
      subtitle = "Works across installed music and podcast players using Android MediaSession.",
    ) {
      if (!state.hasMediaSessionPermission) {
        OutlinedButton(
          onClick = { viewModel.openNotificationAccessSettings() },
          modifier = Modifier.fillMaxWidth(),
        ) {
          Icon(Icons.Rounded.NotificationsActive, contentDescription = null)
          Spacer(Modifier.width(8.dp))
          Text("Grant Notification Access for Track Info")
        }
      }
      LabeledSwitchRow(
        label = "Show Home Music Player",
        checked = cfg.enabled,
        onCheckedChange = { v ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(enabled = v) } }
        },
      )
      LabeledSwitchRow(
        label = "Always Show When Idle",
        description = "Off by default so Home stays ultra-minimal until music is actively playing.",
        checked = cfg.alwaysShowWhenIdle,
        onCheckedChange = { v ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(alwaysShowWhenIdle = v) } }
        },
      )
      OutlinedButton(
        onClick = { viewModel.setHomeArrangeMode(true) },
        modifier = Modifier.fillMaxWidth(),
      ) {
        Icon(Icons.Rounded.OpenWith, contentDescription = null)
        Spacer(Modifier.width(8.dp))
        Text("Drag Music Card on Home Screen")
      }
      ChipSelectorRow(
        label = "Display Mode",
        options = MusicPlayerMode.entries,
        selected = cfg.mode,
        labelProvider = { it.displayName },
        onSelect = { m ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(mode = m) } }
        },
      )
      ChipSelectorRow(
        label = "Card Shape",
        options = ButtonShape.entries,
        selected = cfg.shape,
        labelProvider = { it.displayName },
        onSelect = { s ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(shape = s) } }
        },
      )
      ChipSelectorRow(
        label = "Visual Effect",
        options = VisualEffectStyle.entries,
        selected = cfg.effect,
        labelProvider = { it.displayName },
        onSelect = { fx ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(effect = fx) } }
        },
      )
      FontSelectorRow(
        label = "Player Font",
        selected = cfg.font,
        onSelect = { f ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(font = f) } }
        },
      )
    }

    StudioCard(title = "Position, Size & Colors") {
      LabeledSliderRow(
        label = "Vertical Position",
        value = cfg.yFraction * 100f,
        valueRange = 14f..84f,
        valueDisplay = "${(cfg.yFraction * 100).roundToInt()}%",
        onValueChange = { v ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(yFraction = v / 100f) } }
        },
      )
      LabeledSliderRow(
        label = "Horizontal Offset",
        value = cfg.xFraction * 100f,
        valueRange = 20f..80f,
        valueDisplay = "${(cfg.xFraction * 100).roundToInt()}%",
        onValueChange = { v ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(xFraction = v / 100f) } }
        },
      )
      LabeledSliderRow(
        label = "Player Width",
        value = cfg.widthFraction * 100f,
        valueRange = 60f..94f,
        valueDisplay = "${(cfg.widthFraction * 100).roundToInt()}%",
        onValueChange = { v ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(widthFraction = v / 100f) } }
        },
      )
      LabeledSliderRow(
        label = "Background Opacity",
        value = cfg.backgroundAlpha * 100f,
        valueRange = 20f..95f,
        valueDisplay = "${(cfg.backgroundAlpha * 100).roundToInt()}%",
        onValueChange = { v ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(backgroundAlpha = v / 100f) } }
        },
      )
      ColorSwatchRow(
        label = "Background Color",
        selectedArgb = cfg.backgroundColorArgb,
        onSelect = { c ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(backgroundColorArgb = c) } }
        },
      )
      ColorSwatchRow(
        label = "Accent Color",
        selectedArgb = cfg.accentColorArgb,
        onSelect = { c ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(accentColorArgb = c) } }
        },
      )
      ColorSwatchRow(
        label = "Text Color",
        selectedArgb = cfg.textColorArgb,
        onSelect = { c ->
          scope.launch { viewModel.settingsRepo.updateMusicPlayer { it.copy(textColorArgb = c) } }
        },
      )
    }
  }
}

@Composable
fun NotificationsSettingsScreen(
  state: LauncherUiState,
  viewModel: LauncherViewModel,
  onBack: () -> Unit,
) {
  val scope = rememberCoroutineScope()
  val cfg = state.settings.notifications

  StudioScaffold(title = "Notifications", onBack = onBack) {
    StudioCard(
      title = "Notification Access",
      subtitle = "Android system notifications remain untouched in the top shade. Access is only used to show summaries under matching apps in your list.",
    ) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
      ) {
        Text(
          text = if (state.hasNotificationAccess) "Notification Access Granted" else "Permission Not Granted",
          color = if (state.hasNotificationAccess) MaterialTheme.colorScheme.secondary else MaterialTheme.colorScheme.tertiary,
          fontWeight = FontWeight.SemiBold,
        )
        FilledTonalButton(onClick = { viewModel.openNotificationAccessSettings() }) {
          Text(if (state.hasNotificationAccess) "Manage" else "Grant Access")
        }
      }
      LabeledSwitchRow(
        label = "Show Summaries in App List",
        checked = cfg.showSummariesInAppList,
        onCheckedChange = { v ->
          scope.launch { viewModel.settingsRepo.updateNotifications { it.copy(showSummariesInAppList = v) } }
        },
      )
      LabeledSwitchRow(
        label = "Enable Inline Reply (When App Supports It)",
        checked = cfg.inlineReplyEnabled,
        onCheckedChange = { v ->
          scope.launch { viewModel.settingsRepo.updateNotifications { it.copy(inlineReplyEnabled = v) } }
        },
      )
    }

    StudioCard(title = "Preview Privacy & More Action") {
      ChipSelectorRow(
        label = "Default Privacy Mode",
        options = NotificationPrivacyDefault.entries,
        selected = cfg.defaultPrivacy,
        labelProvider = { it.displayName },
        onSelect = { p ->
          scope.launch { viewModel.settingsRepo.updateNotifications { it.copy(defaultPrivacy = p) } }
        },
      )
      ChipSelectorRow(
        label = "Long Message 'More' Action",
        options = NotificationMoreAction.entries,
        selected = cfg.moreAction,
        labelProvider = { it.displayName },
        onSelect = { m ->
          scope.launch { viewModel.settingsRepo.updateNotifications { it.copy(moreAction = m) } }
        },
      )
    }

    StudioCard(title = "Per-App Preview Privacy", subtitle = "Hide message text for specific apps while keeping unread counts") {
      state.allApps.take(40).forEach { appItem ->
        val isPrivate =
          appItem.hideNotificationPreview ?: (cfg.defaultPrivacy != NotificationPrivacyDefault.SHOW_PREVIEW)
        LabeledSwitchRow(
          label = appItem.displayName,
          description = if (appItem.hideNotificationPreview == null) "Using default" else "Custom override",
          checked = isPrivate,
          onCheckedChange = { hide ->
            scope.launch { viewModel.appsRepo.setNotificationPreviewOverride(appItem, hide) }
          },
        )
      }
    }
  }
}
