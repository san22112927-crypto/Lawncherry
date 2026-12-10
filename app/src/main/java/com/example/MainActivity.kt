package com.example

import android.content.Intent
import android.graphics.Color
import android.os.Bundle
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color as ComposeColor
import androidx.fragment.app.FragmentActivity
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.example.ui.screens.HomeScreen
import com.example.ui.screens.OnboardingScreen
import com.example.ui.screens.customize.*
import com.example.ui.theme.RapidsLauncherTheme
import com.example.viewmodel.CustomizeSectionId
import com.example.viewmodel.LauncherRoute
import com.example.viewmodel.LauncherViewModel

class MainActivity : FragmentActivity() {

  private val viewModel: LauncherViewModel by viewModels()

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    enableEdgeToEdge(
      statusBarStyle = SystemBarStyle.dark(Color.TRANSPARENT),
      navigationBarStyle = SystemBarStyle.dark(Color.TRANSPARENT),
    )

    setContent {
      val state by viewModel.uiState.collectAsStateWithLifecycle()
      val activeAccentArgb =
        remember(state.settings.activeThemeId, state.settings.alphabetNav.activeColorArgb, state.themes.size) {
          state.themes.firstOrNull { it.id == state.settings.activeThemeId }?.accentColorArgb
            ?: state.settings.alphabetNav.activeColorArgb
        }

      val showOnboarding = state.settingsLoaded && !state.settings.general.onboardingCompleted
      val onboardingAudioEnabled = state.settings.general.onboardingAudioEnabled

      LaunchedEffect(showOnboarding, onboardingAudioEnabled) {
        if (showOnboarding && onboardingAudioEnabled) {
          viewModel.welcomeAudio.startOnboardingAmbient()
        } else {
          viewModel.welcomeAudio.stopOnboardingAmbient()
        }
      }

      DisposableEffect(Unit) {
        onDispose {
          viewModel.welcomeAudio.stopOnboardingAmbient()
        }
      }

      RapidsLauncherTheme(darkTheme = true, dynamicColor = false, accentArgb = activeAccentArgb) {
        if (!state.settingsLoaded) {
          Box(modifier = Modifier.fillMaxSize().background(ComposeColor(0xFF060709)))
        } else if (showOnboarding) {
          BackHandler(enabled = true) {
            viewModel.welcomeAudio.stopOnboardingAmbient()
            viewModel.completeOnboarding()
          }
          OnboardingScreen(
            audioEnabled = onboardingAudioEnabled,
            onToggleAudio = { enabled ->
              viewModel.setOnboardingAudioEnabled(enabled)
              if (!enabled) viewModel.welcomeAudio.stopOnboardingAmbient()
            },
            onSkip = {
              viewModel.welcomeAudio.stopOnboardingAmbient()
              viewModel.completeOnboarding()
            },
            onFinish = {
              viewModel.welcomeAudio.stopOnboardingAmbient()
              viewModel.completeOnboarding()
            },
          )
        } else {
          BackHandler(enabled = true) {
            viewModel.onBackPressed()
          }

          AnimatedContent(
            targetState = state.currentRoute,
            contentKey = { route ->
              when (route) {
                LauncherRoute.Home -> "home"
                LauncherRoute.Customize -> "customize"
                is LauncherRoute.CustomizeSection -> "sec_${route.section.name}"
                is LauncherRoute.PrivateVault -> "vault_${route.title}"
              }
            },
            transitionSpec = {
              val isReturningHome = targetState == LauncherRoute.Home
              val enter =
                if (isReturningHome) {
                  fadeIn(tween(180, easing = FastOutSlowInEasing))
                } else {
                  fadeIn(tween(180, easing = FastOutSlowInEasing)) +
                    slideInHorizontally(tween(190, easing = FastOutSlowInEasing)) { it / 12 }
                }
              val exit =
                if (isReturningHome) {
                  fadeOut(tween(150)) + slideOutHorizontally(tween(160)) { it / 12 }
                } else {
                  fadeOut(tween(140))
                }
              enter.togetherWith(exit)
            },
            label = "launcher_route_transition",
          ) { route ->
            when (route) {
              LauncherRoute.Home -> {
                HomeScreen(state = state, viewModel = viewModel)
              }
              LauncherRoute.Customize -> {
                CustomizeDashboardScreen(
                  state = state,
                  viewModel = viewModel,
                  onBack = { viewModel.navigateBack() },
                  onSelectSection = { sec -> viewModel.navigateTo(LauncherRoute.CustomizeSection(sec)) },
                )
              }
              is LauncherRoute.CustomizeSection -> {
                when (route.section) {
                  CustomizeSectionId.UI_SURFACES ->
                    UiSurfacesStudioScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.WALLPAPER_STUDIO ->
                    WallpaperStudioScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.CLOCK_STUDIO ->
                    ClockStudioScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.TYPOGRAPHY_STUDIO ->
                    TypographyStudioScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.THEME_STUDIO ->
                    ThemeStudioScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.APP_LIST ->
                    AppListSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.ALPHABET_NAV ->
                    AlphabetNavSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.FLOATING_BUTTON ->
                    FloatingButtonSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.APP_FOLDERS ->
                    AppFoldersSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.USAGE_BREAKER ->
                    UsageBreakerSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.SECRET_GESTURE ->
                    SecretGestureSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.WIDGETS ->
                    WidgetsSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.MUSIC_PLAYER ->
                    MusicPlayerSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.NOTIFICATIONS ->
                    NotificationsSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.APP_LOCK ->
                    AppLockSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.ZEN_MODE ->
                    ZenModeSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.HIDDEN_APPS ->
                    HiddenAppsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                  CustomizeSectionId.GENERAL ->
                    GeneralSettingsScreen(state = state, viewModel = viewModel, onBack = { viewModel.navigateBack() })
                }
              }
              is LauncherRoute.PrivateVault -> {
                PrivateVaultScreen(
                  title = route.title,
                  filterPackages = route.filterPackages,
                  state = state,
                  viewModel = viewModel,
                  onBack = { viewModel.navigateBack() },
                )
              }
            }
          }
        }
      }
    }
  }

  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    setIntent(intent)
    if (intent.action == Intent.ACTION_MAIN && intent.hasCategory(Intent.CATEGORY_HOME)) {
      viewModel.onHomePressed()
    }
  }

  override fun onResume() {
    super.onResume()
    viewModel.refreshPermissionsAndSessions()
  }

  override fun onPause() {
    viewModel.welcomeAudio.stopOnboardingAmbient()
    super.onPause()
  }

  override fun onDestroy() {
    viewModel.welcomeAudio.stopOnboardingAmbient()
    super.onDestroy()
  }
}
