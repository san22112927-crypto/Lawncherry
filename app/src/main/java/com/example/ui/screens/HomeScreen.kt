package com.example.ui.screens

import android.app.Activity
import android.appwidget.AppWidgetProviderInfo
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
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
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.util.VelocityTracker
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.fragment.app.FragmentActivity
import com.example.model.*
import com.example.security.UsageBreakerManager
import com.example.ui.components.*
import com.example.ui.theme.LcShapes
import com.example.ui.theme.LocalLawncherDesignMode
import com.example.ui.theme.glass
import com.example.ui.theme.lawncher
import com.example.viewmodel.CustomizeSectionId
import com.example.viewmodel.LauncherRoute
import com.example.viewmodel.LauncherUiState
import com.example.viewmodel.LauncherViewModel
import kotlin.math.abs
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

@Composable
fun HomeScreen(
  state: LauncherUiState,
  viewModel: LauncherViewModel,
  modifier: Modifier = Modifier,
) {
  val context = LocalContext.current
  val activity = context as? FragmentActivity
  val density = LocalDensity.current
  val scope = rememberCoroutineScope()

  LaunchedEffect(Unit) {
    viewModel.playWelcomeChimeIfEnabled()
  }

  var containerWidthPx by remember { mutableIntStateOf(0) }
  var containerHeightPx by remember { mutableIntStateOf(0) }
  var showRecoveryPinDialog by remember { mutableStateOf(false) }

  var pairTargetSlot by remember { mutableStateOf<PlacedWidget?>(null) }
  var pendingPairWidgetId by remember { mutableIntStateOf(-1) }
  var pendingPairProvider by remember { mutableStateOf<AppWidgetProviderInfo?>(null) }
  var pendingPairGroupId by remember { mutableStateOf<String?>(null) }
  var pendingUninstallApp by remember { mutableStateOf<InstalledApp?>(null) }

  val uninstallLauncher =
    rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
      val target = pendingUninstallApp
      pendingUninstallApp = null
      if (target != null) {
        viewModel.appsRepo.refreshApps()
        val stillInstalled = viewModel.appsRepo.isPackageInstalled(target.packageName)
        if (!stillInstalled) {
          viewModel.showStatus("Uninstalled ${target.displayName}")
        } else if (result.resultCode == Activity.RESULT_CANCELED) {
          viewModel.showStatus("Uninstall canceled for ${target.displayName}")
        } else {
          viewModel.showStatus("Uninstall not completed for ${target.displayName}")
        }
      }
    }

  val pairConfigLauncher =
    rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
      val info = pendingPairProvider
      val id = pendingPairWidgetId
      val groupId = pendingPairGroupId
      pendingPairProvider = null
      pendingPairWidgetId = -1
      pendingPairGroupId = null
      if (result.resultCode == Activity.RESULT_OK && info != null && id >= 0) {
        viewModel.saveBoundAndroidWidget(
          appWidgetId = id,
          info = info,
          stackGroupId = groupId,
          showOnHome = true,
          placementArea = WidgetPlacementArea.HOME_SCREEN,
        )
      } else if (id >= 0) {
        viewModel.widgetHost.deleteAllocatedWidgetId(id)
      }
    }

  val pairBindLauncher =
    rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
      val info = pendingPairProvider
      val id = pendingPairWidgetId
      val groupId = pendingPairGroupId
      if (result.resultCode == Activity.RESULT_OK && info != null && id >= 0) {
        val cfg = viewModel.widgetHost.createConfigureIntentIfNeeded(info, id)
        if (cfg != null) {
          pairConfigLauncher.launch(cfg)
        } else {
          pendingPairProvider = null
          pendingPairWidgetId = -1
          pendingPairGroupId = null
          viewModel.saveBoundAndroidWidget(
            appWidgetId = id,
            info = info,
            stackGroupId = groupId,
            showOnHome = true,
            placementArea = WidgetPlacementArea.HOME_SCREEN,
          )
        }
      } else {
        if (id >= 0) viewModel.widgetHost.deleteAllocatedWidgetId(id)
        pendingPairProvider = null
        pendingPairWidgetId = -1
        pendingPairGroupId = null
      }
    }

  val scrubLetterState = remember { mutableStateOf<String?>(null) }
  var scrubRequestSeq by remember { mutableIntStateOf(0) }
  var activeListLetter by remember { mutableStateOf<String?>(null) }

  val swipeThresholdPx = with(density) { 40.dp.toPx() }
  val flingVelocityThresholdPx = with(density) { 450.dp.toPx() }
  val armWindowMs = 1000L

  val currentIsAppListOpen by rememberUpdatedState(state.isAppListOpen)
  val currentIsFoldersDrawerOpen by rememberUpdatedState(state.isFoldersDrawerOpen)
  val currentHomeArrangeMode by rememberUpdatedState(state.homeArrangeMode)
  val currentHomeWidgets by rememberUpdatedState(state.homeWidgets)
  val currentFloatingButton by rememberUpdatedState(state.settings.floatingButton)
  val currentContainerWidthPx by rememberUpdatedState(containerWidthPx)
  val currentContainerHeightPx by rememberUpdatedState(containerHeightPx)

  val activeAccentColor = state.settings.clock.accentColorArgb.toComposeColor()

  val singleTapBinding = state.settings.floatingButton.bindings[FloatingGestureSlot.SINGLE_TAP]
  val singleTapBoundApp =
    remember(singleTapBinding, state.allApps) {
      if (singleTapBinding?.actionType == FloatingActionType.LAUNCH_APP && singleTapBinding.targetPackage != null) {
        state.allApps.firstOrNull {
          it.packageName == singleTapBinding.targetPackage &&
            (singleTapBinding.targetActivity == null || it.activityName == singleTapBinding.targetActivity)
        }
      } else {
        null
      }
    }
  val singleTapIconBitmap =
    remember(singleTapBoundApp?.key, singleTapBoundApp?.customIconKey, singleTapBoundApp?.customIconUri, state.iconCacheVersion) {
      singleTapBoundApp?.let { viewModel.getCachedAppIcon(it) }
    }
  val floatingButtonCustomImage =
    remember(state.settings.floatingButton.customImagePath) {
      viewModel.getCachedFloatingButtonImage(state.settings.floatingButton.customImagePath)
    }

  Box(
    modifier =
      modifier
        .fillMaxSize()
        .onSizeChanged {
          containerWidthPx = it.width
          containerHeightPx = it.height
        }
        .pointerInput(swipeThresholdPx, flingVelocityThresholdPx, armWindowMs) {
          val velocityTracker = VelocityTracker()
          val marginPx = with(density) { 10.dp.toPx() }
          val topMinPx = with(density) { 48.dp.toPx() }
          val bottomPadPx = with(density) { 24.dp.toPx() }
          val tapSlopPx = viewConfiguration.touchSlop.coerceAtLeast(with(density) { 16.dp.toPx() })
          var lastArmTapUptimeMs = -armWindowMs - 1L

          awaitEachGesture {
            val down = awaitFirstDown(requireUnconsumed = false, pass = PointerEventPass.Final)
            val cw = currentContainerWidthPx
            val ch = currentContainerHeightPx
            if (currentIsAppListOpen || currentIsFoldersDrawerOpen || currentHomeArrangeMode || cw <= 0 || ch <= 0) {
              lastArmTapUptimeMs = -armWindowMs - 1L
              return@awaitEachGesture
            }

            // Ignore gestures starting inside placed Home widgets (matches WidgetLayer top-left coords)
            val touchedInsideHomeWidget =
              currentHomeWidgets.any { w ->
                val wFrac = w.widthFraction.coerceIn(0.28f, 0.96f)
                val wPx = wFrac * cw
                val hPx = with(density) {
                  if (w.widgetShape == WidgetShape.CIRCLE) minOf(wPx, w.heightDp.coerceIn(84f, 340f).dp.toPx())
                  else w.heightDp.coerceIn(68f, 400f).dp.toPx()
                }
                val effWPx = if (w.widgetShape == WidgetShape.CIRCLE) hPx else wPx
                val maxXFrac = (1f - (effWPx / cw).coerceIn(0.15f, 0.96f)).coerceAtLeast(0.02f)
                val xPx = w.xFraction.coerceIn(0f, maxXFrac) * cw
                val yPx = w.yFraction.coerceIn(0.06f, 0.82f) * ch
                down.position.x in xPx..(xPx + effWPx) && down.position.y in yPx..(yPx + hPx)
              }
            if (touchedInsideHomeWidget) {
              lastArmTapUptimeMs = -armWindowMs - 1L
              return@awaitEachGesture
            }

            // Ignore gestures starting on the Floating Quick Access button
            val fb = currentFloatingButton
            if (fb.enabled && down.isConsumed) {
              lastArmTapUptimeMs = -armWindowMs - 1L
              return@awaitEachGesture
            }

            val isArmed = (down.uptimeMillis - lastArmTapUptimeMs) in 0L..armWindowMs
            velocityTracker.resetTracking()
            velocityTracker.addPosition(down.uptimeMillis, down.position)
            var totalDx = 0f
            var totalDy = 0f
            var movedPastSlop = false
            var consumedByChild = down.isConsumed
            var lastUpUptimeMs = down.uptimeMillis
            var triggered = false

            while (true) {
              val event = awaitPointerEvent(PointerEventPass.Final)
              val change = event.changes.firstOrNull { it.id == down.id } ?: break
              velocityTracker.addPosition(change.uptimeMillis, change.position)
              lastUpUptimeMs = change.uptimeMillis
              val dx = change.position.x - change.previousPosition.x
              val dy = change.position.y - change.previousPosition.y
              if (change.isConsumed && (dx != 0f || dy != 0f || !change.pressed)) {
                consumedByChild = true
              }
              totalDx += dx
              totalDy += dy
              if (abs(totalDx) > tapSlopPx || abs(totalDy) > tapSlopPx) {
                movedPastSlop = true
              }

              if (!change.pressed) {
                if (isArmed && !consumedByChild && movedPastSlop) {
                  val vel = velocityTracker.calculateVelocity()
                  if (abs(totalDx) > abs(totalDy) * 1.15f && totalDx < -18f && vel.x <= -flingVelocityThresholdPx) {
                    lastArmTapUptimeMs = -armWindowMs - 1L
                    viewModel.openAppList()
                    triggered = true
                  } else if (abs(totalDy) > abs(totalDx) * 1.15f && totalDy < -18f && vel.y <= -flingVelocityThresholdPx) {
                    lastArmTapUptimeMs = -armWindowMs - 1L
                    viewModel.openFoldersDrawer()
                    triggered = true
                  }
                }
                break
              }

              if (consumedByChild) {
                lastArmTapUptimeMs = -armWindowMs - 1L
                break
              }

              if (isArmed && movedPastSlop) {
                // Swipe left -> App Drawer wing
                if (totalDx < -swipeThresholdPx && abs(totalDx) > abs(totalDy) * 1.25f) {
                  change.consume()
                  lastArmTapUptimeMs = -armWindowMs - 1L
                  viewModel.openAppList()
                  triggered = true
                  break
                }
                // Swipe up -> Widget Closet (left-side wing)
                if (totalDy < -swipeThresholdPx && abs(totalDy) > abs(totalDx) * 1.25f) {
                  change.consume()
                  lastArmTapUptimeMs = -armWindowMs - 1L
                  viewModel.openFoldersDrawer()
                  triggered = true
                  break
                }
              }
            }

            if (!triggered) {
              val isShortTap = !movedPastSlop && !consumedByChild && (lastUpUptimeMs - down.uptimeMillis) <= 350L
              if (isShortTap) {
                lastArmTapUptimeMs = lastUpUptimeMs
                viewModel.onWallpaperTapped()
              } else {
                lastArmTapUptimeMs = -armWindowMs - 1L
              }
            }
          }
        }
        .testTag("home_screen")
  ) {
    // 1. Wallpaper-first base + Corner/Depth Clock
    WallpaperCanvas(
      wallpaper = state.settings.wallpaper,
      clock = state.settings.clock,
      clockTemporarilyHidden = state.clockTemporarilyHidden || state.isAppListOpen || state.isFoldersDrawerOpen,
      pauseAnimations = state.isAppListOpen || state.isFoldersDrawerOpen || state.currentRoute != LauncherRoute.Home,
    ) {
      HomeClockView(
        settings = state.settings.clock,
        containerWidthPx = containerWidthPx,
        containerHeightPx = containerHeightPx,
        arrangeMode = state.homeArrangeMode,
        onRepositionFinished = { xFrac, yFrac ->
          scope.launch {
            viewModel.settingsRepo.updateClock { it.copy(xFraction = xFrac, yFraction = yFrac) }
          }
        },
      )
    }

    val overlaysVisible = state.isAppListOpen || state.isFoldersDrawerOpen
    if (!overlaysVisible) {

      HomeSurfaceStage(
        surface = state.settings.uiSurface,
        settings = state.settings,
        apps = state.visibleApps,
        playback = state.playbackState,
        onGetCachedIcon = { appItem -> viewModel.getCachedAppIcon(appItem) },
        onLaunchApp = { appItem -> viewModel.launchAppWithChecks(appItem, activity) },
        onOpenAppList = viewModel::openAppList,
        onOpenLeftWidgets = viewModel::openFoldersDrawer,
        onOpenCustomize = { viewModel.navigateTo(LauncherRoute.Customize) },
        onOpenUiSwitcher = { viewModel.navigateTo(LauncherRoute.CustomizeSection(CustomizeSectionId.UI_SURFACES)) },
      )

      if (state.settings.secretGesture.enabled && !state.homeArrangeMode) {
        SecretGestureOverlay(
          settings = state.settings.secretGesture,
          containerWidthPx = containerWidthPx,
          containerHeightPx = containerHeightPx,
          onEvaluateGesture = { points, twoFinger -> viewModel.evaluateSecretGesture(points, twoFinger) },
          onPlainTapOutsideMatch = { viewModel.onWallpaperTapped() },
        )
      }
    }

    // 2. Swappable Main-Screen Widget Slots & MusicPlayerCard (cleanly hidden whenever overlays are active)
    val homeCanvasWidgets = state.homeWidgets
    Box(
      modifier =
        Modifier.fillMaxSize()
          .graphicsLayer { alpha = if (overlaysVisible) 0f else 1f }
    ) {
      WidgetLayer(
        widgets = homeCanvasWidgets,
        widgetHost = viewModel.widgetHost,
        dashboardSettings = state.settings.widgetDashboard,
        editMode = state.widgetEditMode && !overlaysVisible,
        playback = state.playbackState,
        builtInNoteText = state.builtInNoteText,
        folders = state.folders,
        usageSummaries = state.usageSummaries,
        zenActive = viewModel.zenManager.isZenCurrentlyEnforced(state.settings.zenMode),
        containerWidthPx = containerWidthPx,
        containerHeightPx = containerHeightPx,
        onUpdateWidget = viewModel::updatePlacedWidget,
        onPairWidgetInSlot = { slotLead -> pairTargetSlot = slotLead },
        onRemoveWidget = viewModel::removePlacedWidget,
        onUpdateBuiltInNote = { txt -> scope.launch { viewModel.settingsRepo.updateBuiltInNote(txt) } },
        onPlayPauseMedia = { viewModel.mediaRepo.togglePlayPause() },
        onLaunchFolderApp = { pkg ->
          val target = state.allApps.firstOrNull { it.packageName == pkg }
          if (target != null) viewModel.launchAppWithChecks(target, activity)
        },
        onTakeBreakClick = { viewModel.startGlobalUsageBreak(15) },
        onToggleZenClick = viewModel::toggleZenModeQuick,
        onPlayWelcomeChime = { viewModel.playWelcomeChimeIfEnabled(forcePreview = true) },
        onExitEditMode = { viewModel.setHomeArrangeMode(false) },
      )

      if (!overlaysVisible) {
        MusicPlayerCard(
          settings = state.settings.musicPlayer,
          playback = state.playbackState,
          hasMediaSessionPermission = state.hasMediaSessionPermission,
          containerWidthPx = containerWidthPx,
          containerHeightPx = containerHeightPx,
          repositionMode = state.homeArrangeMode,
          onRepositionFinished = { xFrac, yFrac ->
            scope.launch {
              viewModel.settingsRepo.updateMusicPlayer { it.copy(xFraction = xFrac, yFraction = yFrac) }
            }
          },
          onPlayPause = { viewModel.mediaRepo.togglePlayPause() },
          onSkipNext = { viewModel.mediaRepo.skipNext() },
          onSkipPrevious = { viewModel.mediaRepo.skipPrevious() },
          onToggleMode = {
            scope.launch {
              viewModel.settingsRepo.updateMusicPlayer { current ->
                current.copy(
                  mode =
                    if (current.mode == MusicPlayerMode.COMPACT) MusicPlayerMode.EXPANDED
                    else MusicPlayerMode.COMPACT
                )
              }
            }
          },
          onOpenPlayerApp = { viewModel.mediaRepo.openActiveMediaApp() },
          onGrantMediaAccess = { viewModel.openNotificationAccessSettings() },
        )
      }
    }

    if (!overlaysVisible) {
      val designMode = LocalLawncherDesignMode.current
      val topClock = state.settings.clock
      val topClockInZone = topClock.style != ClockStyle.NONE && topClock.yFraction < 0.18f
      val chipsVisible =
        state.settings.general.showHomeStatusChips &&
          !state.homeArrangeMode &&
          !(topClockInZone && topClock.alignment == ListAlignment.CENTER)
      if (chipsVisible) {
        val chipsOnStart = topClockInZone && topClock.alignment == ListAlignment.END
        val alphaOnRight = state.settings.alphabetNav.enabled && state.settings.alphabetNav.position == AlphabetPosition.RIGHT
        val alphaOnLeft = state.settings.alphabetNav.enabled && state.settings.alphabetNav.position == AlphabetPosition.LEFT
        HomeStatusChips(
          modifier =
            Modifier.align(if (chipsOnStart) Alignment.TopStart else Alignment.TopEnd)
              .padding(start = if (alphaOnLeft) 40.dp else 0.dp, end = if (alphaOnRight) 40.dp else 0.dp),
        )
      }

      // 3b. Dismissible "Set as Default Home" banner when not default launcher
      AnimatedVisibility(
        visible = !state.isDefaultHome &&
          !state.settings.general.defaultHomePromptDismissed &&
          !state.homeArrangeMode,
        enter = fadeIn(),
        exit = fadeOut(),
        modifier =
          Modifier.align(Alignment.BottomCenter)
            .navigationBarsPadding()
            .padding(start = 18.dp, end = 18.dp, bottom = 94.dp),
      ) {
        Row(
          verticalAlignment = Alignment.CenterVertically,
          horizontalArrangement = Arrangement.spacedBy(10.dp),
          modifier =
            Modifier.widthIn(max = 500.dp)
              .fillMaxWidth()
              .then(
                if (designMode == LawncherDesignMode.ALTERNATIVE) {
                  Modifier.clip(LcShapes.CardSmall)
                    .background(MaterialTheme.lawncher.card.copy(alpha = 0.94f))
                    .border(1.dp, MaterialTheme.lawncher.hairline, LcShapes.CardSmall)
                } else {
                  Modifier.clip(RoundedCornerShape(20.dp))
                    .background(Color(0xD80E0F11))
                    .glass(raised = true, radius = 20.dp)
                }
              )
              .padding(start = 14.dp, end = 8.dp, top = 8.dp, bottom = 8.dp)
              .testTag("default_home_banner"),
        ) {
          Icon(
            Icons.Rounded.Home,
            contentDescription = null,
            tint = activeAccentColor,
            modifier = Modifier.size(20.dp),
          )
          Column(modifier = Modifier.weight(1f)) {
            Text(
              text = "Set LAWNCHER as Home",
              color = Color.White,
              fontSize = 13.sp,
              fontWeight = FontWeight.SemiBold,
            )
            Text(
              text = "Keep your wallpaper & widgets on every Home press",
              color = Color.White.copy(alpha = 0.65f),
              fontSize = 11.sp,
            )
          }
          FilledTonalButton(
            onClick = { viewModel.openDefaultHomeSettings() },
            contentPadding = PaddingValues(horizontal = 12.dp, vertical = 4.dp),
            modifier = Modifier.height(34.dp).testTag("default_home_set_btn"),
          ) {
            Text("Set", fontSize = 12.sp)
          }
          IconButton(
            onClick = { viewModel.dismissDefaultHomePrompt() },
            modifier = Modifier.size(34.dp).testTag("dismiss_default_home_banner"),
          ) {
            Icon(Icons.Rounded.Close, contentDescription = "Dismiss default home prompt", tint = Color.White.copy(alpha = 0.72f), modifier = Modifier.size(16.dp))
          }
        }
      }

      // 4. Lower-Right Direct-Launch Multi-Gesture Floating Shortcut (+) Button
      FloatingShortcutButton(
        settings = state.settings.floatingButton,
        containerWidthPx = containerWidthPx,
        containerHeightPx = containerHeightPx,
        repositionMode = state.buttonRepositionMode || state.homeArrangeMode,
        onRepositionFinished = { xFrac, yFrac ->
          scope.launch {
            viewModel.settingsRepo.updateFloatingButton { it.copy(xFraction = xFrac, yFraction = yFrac) }
          }
        },
        onGestureTriggered = { slot -> viewModel.handleFloatingGesture(slot, activity) },
        singleTapIconBitmap = singleTapIconBitmap,
        customImageBitmap = floatingButtonCustomImage,
      )

      // Tap anywhere on empty screen then swipe left (App Drawer) or up (Widget Closet) within 1 second.

      if (viewModel.zenManager.isZenCurrentlyEnforced(state.settings.zenMode)) {
        val rem = viewModel.zenManager.remainingMinutes(state.settings.zenMode)
        val statusChipsTopEnd = chipsVisible && !(topClockInZone && topClock.alignment == ListAlignment.END)
        val zenChipTopOffset = if (statusChipsTopEnd) 40.dp else 0.dp
        LcChip(
          text = if (rem > 0) "Zen Mode • ${rem}m" else "Zen Mode Active",
          selected = true,
          tone = LcTone.Lime,
          leadingIcon = Icons.Rounded.HourglassTop,
          onClick = { viewModel.navigateTo(LauncherRoute.CustomizeSection(CustomizeSectionId.ZEN_MODE)) },
          modifier = Modifier.align(Alignment.TopEnd).statusBarsPadding().padding(top = 16.dp + zenChipTopOffset, end = 16.dp),
        )
      }

      if (state.homeArrangeMode) {
        val arrangeBarMod =
          if (designMode == LawncherDesignMode.ALTERNATIVE) {
            Modifier.align(Alignment.BottomCenter)
              .navigationBarsPadding()
              .padding(horizontal = 16.dp, vertical = 16.dp)
              .clip(LcShapes.CardSmall)
              .background(MaterialTheme.lawncher.card.copy(alpha = 0.96f))
              .border(1.dp, MaterialTheme.lawncher.hairline, LcShapes.CardSmall)
              .testTag("home_arrange_bar")
          } else {
            Modifier.align(Alignment.BottomCenter)
              .navigationBarsPadding()
              .padding(horizontal = 16.dp, vertical = 16.dp)
              .clip(RoundedCornerShape(22.dp))
              .background(Color(0xDC0E0F11))
              .glass(raised = true, radius = 22.dp)
              .testTag("home_arrange_bar")
          }
        Box(modifier = arrangeBarMod) {
          Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
          ) {
            TextButton(onClick = { viewModel.navigateTo(LauncherRoute.CustomizeSection(CustomizeSectionId.CLOCK_STUDIO)) }) {
              Icon(Icons.Rounded.Schedule, contentDescription = null, modifier = Modifier.size(18.dp))
              Spacer(Modifier.width(4.dp))
              Text("Clock")
            }
            TextButton(onClick = { viewModel.navigateTo(LauncherRoute.CustomizeSection(CustomizeSectionId.WIDGETS)) }) {
              Icon(Icons.Rounded.Widgets, contentDescription = null, modifier = Modifier.size(18.dp))
              Spacer(Modifier.width(4.dp))
              Text("Widgets")
            }
            TextButton(onClick = { viewModel.navigateTo(LauncherRoute.Customize) }) {
              Icon(Icons.Rounded.Tune, contentDescription = null, modifier = Modifier.size(18.dp))
              Spacer(Modifier.width(4.dp))
              Text("Studio")
            }
            if (designMode == LawncherDesignMode.ALTERNATIVE) {
              LcPillButton(
                text = "Done",
                onClick = { viewModel.setHomeArrangeMode(false) },
                tone = LcTone.Lime,
                modifier = Modifier.testTag("home_arrange_done_btn"),
              )
            } else {
              Button(
                onClick = { viewModel.setHomeArrangeMode(false) },
                shape = CircleShape,
                contentPadding = PaddingValues(horizontal = 14.dp, vertical = 6.dp),
                modifier = Modifier.defaultMinSize(minHeight = 48.dp).testTag("home_arrange_done_btn"),
              ) {
                Text("Done")
              }
            }
          }
        }
      } else if (state.buttonRepositionMode) {
        FilledTonalButton(
          onClick = { viewModel.setButtonRepositionMode(false) },
          modifier = Modifier.align(Alignment.TopCenter).statusBarsPadding().padding(top = 12.dp),
        ) {
          Text("Done Moving Button")
        }
      }
    }

    // 5. Left-Side Independent Widget Closet & App Folders Panel
    LeftFoldersDrawer(
      visible = state.isFoldersDrawerOpen,
      placedWidgets = state.closetWidgets,
      widgetHost = viewModel.widgetHost,
      dashboardSettings = state.settings.widgetDashboard,
      playback = state.playbackState,
      builtInNoteText = state.builtInNoteText,
      folders = remember(state.folders) { state.folders.filter { it.showInCloset } },
      usageSummaries = state.usageSummaries,
      zenActive = viewModel.zenManager.isZenCurrentlyEnforced(state.settings.zenMode),
      allApps = state.allApps,
      iconStyle = state.settings.appList.iconStyle,
      font = state.settings.appList.font,
      accentColorArgb = activeAccentColor.let { state.settings.clock.accentColorArgb },
      iconCacheVersion = state.iconCacheVersion,
      onGetCachedIcon = { appItem -> viewModel.getCachedAppIcon(appItem) },
      onLaunchApp = { appItem -> viewModel.launchAppWithChecks(appItem, activity) },
      onAddBuiltInWidget = { type, placeOnHome ->
        viewModel.addBuiltInWidget(
          type = type,
          showOnHome = placeOnHome,
          placementArea =
            if (placeOnHome) WidgetPlacementArea.HOME_SCREEN else WidgetPlacementArea.WIDGET_CLOSET,
        )
      },
      onSaveBoundAndroidWidget = { id, info, placeOnHome ->
        viewModel.saveBoundAndroidWidget(
          appWidgetId = id,
          info = info,
          showOnHome = placeOnHome,
          placementArea =
            if (placeOnHome) WidgetPlacementArea.HOME_SCREEN else WidgetPlacementArea.WIDGET_CLOSET,
        )
      },
      onUpdateWidget = viewModel::updatePlacedWidget,
      onSwapWidgetOrder = viewModel::swapLeftWidgetOrder,
      onCopyWidgetToHome = { w -> viewModel.copyWidgetToArea(w, WidgetPlacementArea.HOME_SCREEN) },
      onRemoveWidget = viewModel::removePlacedWidget,
      onUpdateBuiltInNote = { txt -> scope.launch { viewModel.settingsRepo.updateBuiltInNote(txt) } },
      onPlayPauseMedia = { viewModel.mediaRepo.togglePlayPause() },
      onTakeBreakClick = { viewModel.startGlobalUsageBreak(15) },
      onToggleZenClick = viewModel::toggleZenModeQuick,
      onPlayWelcomeChime = { viewModel.playWelcomeChimeIfEnabled(forcePreview = true) },
      onCreateQuickFolder = { name ->
        val samplePkgs = state.visibleApps.take(4).map { it.packageName }
        viewModel.createFolder(name, samplePkgs)
      },
      onOpenFoldersStudio = { viewModel.navigateTo(LauncherRoute.CustomizeSection(CustomizeSectionId.APP_FOLDERS)) },
      onOpenWidgetsStudio = { viewModel.navigateTo(LauncherRoute.CustomizeSection(CustomizeSectionId.WIDGETS)) },
      onOpenCustomize = { viewModel.navigateTo(LauncherRoute.Customize) },
      onClose = viewModel::closeFoldersDrawer,
    )

    // 6. Right-Side Swipe & Alphabet Tap Wallpaper-First App List Overlay
    AppListOverlay(
      visible = state.isAppListOpen,
      apps = state.visibleApps,
      allApps = state.allApps,
      iconCacheVersion = state.iconCacheVersion,
      appListSettings = state.settings.appList,
      alphabetSettings = state.settings.alphabetNav,
      notificationSettings = state.settings.notifications,
      notificationSummaries = state.notificationSummaries,
      targetLetterFilter = state.targetAlphabetLetter,
      scrubLetterState = scrubLetterState,
      scrubRequestSeq = scrubRequestSeq,
      onFirstVisibleLetterChanged = { activeListLetter = it },
      onClearLetterFilter = { viewModel.setTargetAlphabetLetter(null) },
      onClose = viewModel::closeAppList,
      onOpenSafety = { viewModel.navigateTo(LauncherRoute.CustomizeSection(CustomizeSectionId.USAGE_BREAKER)) },
      onOpenCustomize = { viewModel.navigateTo(LauncherRoute.Customize) },
      onLaunchApp = { appItem -> viewModel.launchAppWithChecks(appItem, activity) },
      onLaunchShortcut = viewModel::launchShortcut,
      onGetCachedIcon = { appItem -> viewModel.getCachedAppIcon(appItem) },
      onLoadShortcuts = { pkg -> viewModel.loadShortcutsForApp(pkg) },
      onRenameApp = { appItem, newLabel -> scope.launch { viewModel.appsRepo.renameApp(appItem, newLabel) } },
      onHideApp = { appItem ->
        scope.launch { viewModel.appsRepo.setHidden(appItem, true) }
        viewModel.showStatus("${appItem.displayName} moved to Hidden Apps")
      },
      onSetCustomIcon = { appItem, key, uri ->
        if (uri != null) {
          viewModel.saveCustomAppIconFromUri(appItem, uri)
        } else {
          scope.launch { viewModel.appsRepo.setCustomIcon(appItem, key, null) }
        }
      },
      onSaveCroppedIcon = viewModel::saveCroppedCustomAppIcon,
      onImportIconUrl = { appItem, url -> viewModel.saveCustomAppIconFromUrl(appItem, url) },
      onSetCustomIconShape = { appItem, shape -> viewModel.setCustomAppIconShape(appItem, shape) },
      onAppInfo = { appItem -> viewModel.appsRepo.openAppInfo(appItem.packageName) },
      onUninstall = { appItem ->
        val uninstallIntent = viewModel.appsRepo.buildUninstallIntent(appItem.packageName)
        pendingUninstallApp = appItem
        runCatching {
          uninstallLauncher.launch(uninstallIntent)
        }.onFailure {
          pendingUninstallApp = null
          viewModel.appsRepo.openAppInfo(appItem.packageName)
          viewModel.showStatus("Opened App Info to uninstall ${appItem.displayName}")
        }
      },
      onSendInlineReply = { pkg, msg -> viewModel.notifRepo.sendInlineReply(pkg, msg) },
    )

    // 7. Always-Present Transparent A-Z Index Strip (All A-Z letters on Main Screen; matching letters + S in drawer)
    if (!state.homeArrangeMode && !state.isFoldersDrawerOpen && state.settings.alphabetNav.enabled) {
      val indexLetters =
        remember(state.isAppListOpen, state.visibleApps) {
          if (!state.isAppListOpen) {
            ('A'..'Z').map { it.toString() }
          } else {
            val present = state.visibleApps.mapTo(mutableSetOf()) { it.indexLetter }
            present.add("S")
            val az = ('A'..'Z').map { it.toString() }.filter { it in present }
            if ("#" in present) az + "#" else az
          }
        }
      AlphabetIndexBar(
        letters = indexLetters,
        activeLetter = if (state.isAppListOpen) activeListLetter else null,
        settings = state.settings.alphabetNav,
        onLetterSelected = { letter ->
          scrubLetterState.value = letter
          scrubRequestSeq++
          if (!state.isAppListOpen) {
            viewModel.openAppListAtLetter(letter)
          }
        },
        onScrubStateChanged = { letter, _ -> scrubLetterState.value = letter },
        modifier =
          Modifier.align(
            if (state.settings.alphabetNav.position == AlphabetPosition.RIGHT) Alignment.CenterEnd
            else Alignment.CenterStart
          )
            .systemBarsPadding()
            .padding(start = 4.dp, end = 4.dp, top = 28.dp, bottom = 74.dp),
      )
    }

    // Usage Breaker Mindful Pause / Daily Limit Gate Dialog
    state.usageGate?.let { gate ->
      var countdown by remember(gate.app.key, gate.reason) {
        mutableIntStateOf(if (gate.reason == UsageBreakerManager.GateReason.MINDFUL_PAUSE) gate.pauseDelaySeconds else 0)
      }
      LaunchedEffect(gate.app.key, gate.reason) {
        while (countdown > 0) {
          delay(1_000L)
          countdown--
        }
      }

      val titleText =
        when (gate.reason) {
          UsageBreakerManager.GateReason.GLOBAL_BREAK_ACTIVE -> "Mindful Break Active"
          UsageBreakerManager.GateReason.DAILY_LIMIT_REACHED -> "${gate.app.displayName} reached daily limit"
          UsageBreakerManager.GateReason.MINDFUL_PAUSE -> "Take a breath before ${gate.app.displayName}"
          UsageBreakerManager.GateReason.NONE -> ""
        }
      val bodyText =
        when (gate.reason) {
          UsageBreakerManager.GateReason.GLOBAL_BREAK_ACTIVE ->
            "You started a Usage Breaker cooldown. Stay off distracting apps or grant a 5-minute emergency pass."
          UsageBreakerManager.GateReason.DAILY_LIMIT_REACHED ->
            "Used ${gate.minutesUsedToday}m today (limit ${gate.rule?.dailyLimitMinutes ?: 30}m). Are you sure you need this right now?"
          UsageBreakerManager.GateReason.MINDFUL_PAUSE ->
            if (countdown > 0) "Pause for $countdown second(s)... (${gate.minutesUsedToday}m used today)"
            else "Ready when you are. Used ${gate.minutesUsedToday}m today."
          UsageBreakerManager.GateReason.NONE -> ""
        }

      AlertDialog(
        onDismissRequest = viewModel::dismissUsageGate,
        icon = { Icon(Icons.Rounded.Shield, contentDescription = null) },
        title = { Text(titleText) },
        text = { Text(bodyText) },
        confirmButton = {
          TextButton(onClick = viewModel::dismissUsageGate) { Text("Stay Focused") }
        },
        dismissButton = {
          Row {
            TextButton(
              enabled = countdown == 0,
              onClick = { viewModel.proceedAfterUsageBreaker(gate.app, 5, activity) },
            ) {
              Text(if (countdown > 0) "Wait ${countdown}s" else "5m Pass")
            }
          }
        },
      )
    }

    // Zen Mode block dialog
    state.zenBlockedApp?.let { blocked ->
      AlertDialog(
        onDismissRequest = viewModel::dismissZenBlock,
        icon = { Icon(Icons.Rounded.HourglassTop, contentDescription = null) },
        title = { Text("${blocked.displayName} is paused by Zen Mode") },
        text = {
          val rem = viewModel.zenManager.remainingMinutes(state.settings.zenMode)
          Text(
            if (rem > 0) "$rem minute(s) remaining in your focus session. You can adjust exceptions or end Zen Mode in Customize."
            else "Your scheduled Zen Mode focus window is active."
          )
        },
        confirmButton = { TextButton(onClick = viewModel::dismissZenBlock) { Text("Stay Focused") } },
        dismissButton = {
          TextButton(
            onClick = {
              viewModel.dismissZenBlock()
              viewModel.navigateTo(LauncherRoute.CustomizeSection(CustomizeSectionId.ZEN_MODE))
            }
          ) { Text("Zen Settings") }
        },
      )
    }

    if (showRecoveryPinDialog) {
      var pinInput by remember { mutableStateOf("") }
      var pinError by remember { mutableStateOf<String?>(null) }
      AlertDialog(
        onDismissRequest = { showRecoveryPinDialog = false },
        icon = { Icon(Icons.Rounded.LockOpen, contentDescription = null) },
        title = { Text("Secret Gesture Recovery") },
        text = {
          Column {
            OutlinedTextField(
              value = pinInput,
              onValueChange = { pinInput = it; pinError = null },
              label = { Text("Recovery PIN") },
              singleLine = true,
            )
            if (pinError != null) Text(pinError!!, color = MaterialTheme.colorScheme.error)
          }
        },
        confirmButton = {
          TextButton(
            onClick = {
              if (viewModel.verifySecretRecoveryPin(pinInput)) showRecoveryPinDialog = false
              else pinError = "Incorrect PIN"
            }
          ) { Text("Unlock") }
        },
        dismissButton = { TextButton(onClick = { showRecoveryPinDialog = false }) { Text("Cancel") } },
      )
    }

    pairTargetSlot?.let { target ->
      var pairTab by remember { mutableIntStateOf(0) }
      val systemProviders = remember { viewModel.widgetHost.getInstalledProviders() }
      AlertDialog(
        onDismissRequest = { pairTargetSlot = null },
        title = { Text("Pair Swappable Widget") },
        text = {
          Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text(
              "Swipe left/right on this wallpaper widget slot to switch between paired widgets in the same spot.",
              style = MaterialTheme.typography.bodySmall,
              color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
              FilterChip(selected = pairTab == 0, onClick = { pairTab = 0 }, label = { Text("Built-in") })
              FilterChip(selected = pairTab == 1, onClick = { pairTab = 1 }, label = { Text("System Apps") })
            }
            LazyColumn(modifier = Modifier.height(270.dp)) {
              if (pairTab == 0) {
                items(WidgetType.entries.filter { it != WidgetType.ANDROID_APP_WIDGET }) { wType ->
                  Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                    modifier =
                      Modifier.fillMaxWidth()
                        .clip(RoundedCornerShape(10.dp))
                        .clickable {
                          viewModel.pairBuiltInWidgetWithSlot(target, wType)
                          pairTargetSlot = null
                        }
                        .padding(horizontal = 8.dp, vertical = 10.dp),
                  ) {
                    Text(wType.displayName, fontWeight = FontWeight.Medium)
                    Icon(Icons.Rounded.AddCircleOutline, contentDescription = null, modifier = Modifier.size(18.dp))
                  }
                }
              } else if (systemProviders.isEmpty()) {
                item {
                  Text(
                    "No third-party Android AppWidget providers found on this device.",
                    style = MaterialTheme.typography.bodySmall,
                    modifier = Modifier.padding(12.dp),
                  )
                }
              } else {
                items(systemProviders, key = { it.provider.flattenToString() }) { info ->
                  val label = info.loadLabel(context.packageManager).ifBlank { info.provider.shortClassName }
                  Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                    modifier =
                      Modifier.fillMaxWidth()
                        .clip(RoundedCornerShape(10.dp))
                        .clickable {
                          val groupId = target.stackGroupId ?: "stack_${target.id}"
                          scope.launch {
                            if (target.stackGroupId == null) {
                              viewModel.widgetHost.updateWidgetLayout(target.copy(stackGroupId = groupId, stackOrder = 0))
                            }
                            val allocatedId = viewModel.widgetHost.allocateWidgetId()
                            if (viewModel.widgetHost.tryBindWidget(allocatedId, info)) {
                              val cfg = viewModel.widgetHost.createConfigureIntentIfNeeded(info, allocatedId)
                              if (cfg != null) {
                                pendingPairWidgetId = allocatedId
                                pendingPairProvider = info
                                pendingPairGroupId = groupId
                                pairConfigLauncher.launch(cfg)
                              } else {
                                viewModel.saveBoundAndroidWidget(
                                  appWidgetId = allocatedId,
                                  info = info,
                                  stackGroupId = groupId,
                                  showOnHome = true,
                                  placementArea = WidgetPlacementArea.HOME_SCREEN,
                                )
                              }
                            } else {
                              pendingPairWidgetId = allocatedId
                              pendingPairProvider = info
                              pendingPairGroupId = groupId
                              pairBindLauncher.launch(viewModel.widgetHost.createBindIntent(allocatedId, info))
                            }
                            pairTargetSlot = null
                          }
                        }
                        .padding(horizontal = 8.dp, vertical = 10.dp),
                  ) {
                    Column(modifier = Modifier.weight(1f)) {
                      Text(label, fontWeight = FontWeight.Medium)
                      Text(
                        info.provider.packageName,
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                      )
                    }
                    Icon(Icons.Rounded.AddCircleOutline, contentDescription = null, modifier = Modifier.size(18.dp))
                  }
                }
              }
            }
          }
        },
        confirmButton = {
          TextButton(onClick = { pairTargetSlot = null }) { Text("Done") }
        },
      )
    }

    state.statusMessage?.let { msg ->
      Snackbar(
        modifier = Modifier.align(Alignment.BottomCenter).navigationBarsPadding().padding(16.dp),
        action = { TextButton(onClick = viewModel::clearStatusMessage) { Text("OK") } },
      ) {
        Text(msg)
      }
    }
  }
}
