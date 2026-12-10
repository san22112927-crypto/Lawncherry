package com.example

import android.content.Context
import android.content.Intent
import androidx.compose.ui.test.assertCountEquals
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.hasTestTag
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.longClick
import androidx.compose.ui.test.onAllNodesWithTag
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollToNode
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.swipeLeft
import androidx.compose.ui.test.swipeRight
import androidx.test.core.app.ApplicationProvider
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class ExampleRobolectricTest {

  @get:Rule val composeRule = createAndroidComposeRule<MainActivity>()

  @Test
  fun appName_matchesLawncher() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    assertEquals("LAWNCHER", context.getString(R.string.app_name))
  }

  @Test
  fun homeIntentFilter_resolvesMainActivity() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val homeIntent =
      Intent(Intent.ACTION_MAIN).apply {
        addCategory(Intent.CATEGORY_HOME)
        `package` = context.packageName
      }
    val resolved = context.packageManager.resolveActivity(homeIntent, 0)
    assertNotNull(resolved)
    assertEquals(MainActivity::class.java.name, resolved?.activityInfo?.name)
  }

  @Test
  fun homeGesturesDirectPlusHorizontalWidgetsAndCustomizeStudios_cujWorks() {
    // Wait for first-launch Onboarding screen, verify audio toggle & Skip into Home
    composeRule.waitUntil(timeoutMillis = 5_000L) {
      composeRule.onAllNodes(hasTestTag("onboarding_screen")).fetchSemanticsNodes().isNotEmpty()
    }
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("onboarding_screen").assertIsDisplayed()
    composeRule.onNodeWithTag("onboarding_audio_toggle").assertIsDisplayed()
    composeRule.onNodeWithTag("onboarding_skip_btn").assertIsDisplayed().performClick()

    composeRule.waitUntil(timeoutMillis = 5_000L) {
      composeRule.onAllNodes(hasTestTag("alphabet_index_bar")).fetchSemanticsNodes().isNotEmpty()
    }
    composeRule.waitForIdle()

    // Direct-to-home with ALL 26 A-Z letters displayed & Floating +
    composeRule.onNodeWithTag("home_screen").assertIsDisplayed()
    composeRule.onNodeWithTag("alphabet_index_bar").assertIsDisplayed()
    composeRule.onNodeWithTag("floating_shortcut_button").assertIsDisplayed()
    composeRule.onNodeWithText("A").assertIsDisplayed()
    composeRule.onNodeWithText("Z").assertIsDisplayed()

    // Dismiss default home banner if present
    if (composeRule.onAllNodesWithTag("default_home_banner").fetchSemanticsNodes().isNotEmpty()) {
      composeRule.onNodeWithTag("dismiss_default_home_banner").performClick()
      composeRule.waitForIdle()
      composeRule.onAllNodesWithTag("default_home_banner").assertCountEquals(0)
    }

    // Long-pressing home screen must NOT enter Arrange/Customize mode
    composeRule.onNodeWithTag("home_screen").performTouchInput { longClick() }
    composeRule.mainClock.advanceTimeBy(700L)
    composeRule.waitForIdle()
    composeRule.onAllNodesWithTag("home_arrange_bar").assertCountEquals(0)

    // Clicking floating + never opens a Quick Access popup panel
    composeRule.onNodeWithTag("floating_shortcut_button").performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onAllNodesWithTag("floating_quick_panel").assertCountEquals(0)
    if (composeRule.onAllNodesWithTag("studio_back_button").fetchSemanticsNodes().isNotEmpty()) {
      composeRule.onNodeWithTag("studio_back_button").performClick()
      composeRule.mainClock.advanceTimeBy(300L)
      composeRule.waitForIdle()
    }

    // Swiping right from the left edge opens the strictly vertical Left Widgets & App Clusters feed
    composeRule.onNodeWithTag("home_screen").performTouchInput { swipeRight() }
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("folders_drawer_overlay").assertIsDisplayed()

    // Verify top header buttons do not overlap
    val addBtnBounds = composeRule.onNodeWithTag("left_panel_add_widget_btn").getUnclippedBoundsInRoot()
    val closeBtnBounds = composeRule.onNodeWithTag("close_folders_drawer_btn").getUnclippedBoundsInRoot()
    assertTrue(
      "Expected Add (${addBtnBounds.right}) and Close (${closeBtnBounds.left}) header controls not to overlap",
      addBtnBounds.right <= closeBtnBounds.left,
    )

    // Add a built-in widget into Left Vertical Feed and verify strictly vertical list (never horizontal LazyRow)
    composeRule.onNodeWithTag("left_panel_add_widget_btn").performClick()
    composeRule.waitForIdle()
    composeRule.onNodeWithText("Built-in").performClick()
    composeRule.waitForIdle()
    composeRule.onNodeWithText("Digital Clock").performClick()
    composeRule.waitUntil(timeoutMillis = 5_000L) {
      composeRule.onAllNodesWithTag("left_widget_vertical_list").fetchSemanticsNodes().isNotEmpty()
    }
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("left_widget_vertical_list").assertIsDisplayed()
    composeRule.onAllNodesWithTag("left_widget_horizontal_list").assertCountEquals(0)

    // Swiping horizontally left anywhere inside Left Panel returns immediately to Wallpaper Home
    composeRule.onNodeWithTag("folders_drawer_overlay").performTouchInput { swipeLeft() }
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitUntil(timeoutMillis = 5_000L) {
      composeRule.onAllNodes(hasTestTag("folders_drawer_overlay")).fetchSemanticsNodes().isEmpty()
    }
    composeRule.waitForIdle()

    // Swiping inward from the right opens clean A-Z App List Overlay (NO 'X' close button, NO search bar, NO "Applications" header)
    composeRule.onNodeWithTag("home_screen").performTouchInput { swipeLeft() }
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitUntil(timeoutMillis = 5_000L) {
      composeRule.onAllNodes(hasTestTag("app_list_overlay")).fetchSemanticsNodes().isNotEmpty()
    }
    composeRule.onNodeWithTag("app_list_overlay").assertIsDisplayed()
    composeRule.onAllNodesWithTag("close_app_list_button").assertCountEquals(0)
    composeRule.onAllNodesWithTag("app_search_input").assertCountEquals(0)
    composeRule.onAllNodes(hasText("Applications")).assertCountEquals(0)

    // Open Settings & Customize under the 'S' section block
    composeRule.onNodeWithTag("app_drawer_list")
      .performScrollToNode(hasTestTag("open_customize_button"))
    composeRule.onNodeWithText("Safety & Wellbeing").assertIsDisplayed()
    composeRule.onNodeWithText("Settings & Customize").assertIsDisplayed()
    composeRule.onNodeWithTag("open_customize_button").assertIsDisplayed().performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()

    // Customize dashboard renders interactive live stage & official website button
    composeRule.onNodeWithTag("customize_dashboard_grid").assertIsDisplayed()
    composeRule.onNodeWithTag("customize_live_preview_stage").assertIsDisplayed()

    // Open Clock Studio & Typography Studio
    composeRule.onNodeWithTag("customize_dashboard_grid")
      .performScrollToNode(hasTestTag("dashboard_card_CLOCK_STUDIO"))
    composeRule.onNodeWithTag("dashboard_card_CLOCK_STUDIO").assertIsDisplayed().performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("clock_studio_preview").assertIsDisplayed()
    composeRule.onNodeWithTag("studio_back_button").performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()

    composeRule.onNodeWithTag("customize_dashboard_grid")
      .performScrollToNode(hasTestTag("dashboard_card_TYPOGRAPHY_STUDIO"))
    composeRule.onNodeWithTag("dashboard_card_TYPOGRAPHY_STUDIO").assertIsDisplayed().performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("typography_specimen_card").assertIsDisplayed()
    composeRule.onNodeWithTag("studio_back_button").performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()

    // Open Theme Studio & verify easy .json upload trigger
    composeRule.onNodeWithTag("customize_dashboard_grid")
      .performScrollToNode(hasTestTag("dashboard_card_THEME_STUDIO"))
    composeRule.onNodeWithTag("dashboard_card_THEME_STUDIO").assertIsDisplayed().performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("themes_lazy_list").assertIsDisplayed()
    composeRule.onNodeWithTag("upload_theme_file_btn").assertIsDisplayed()
    composeRule.onNodeWithTag("studio_back_button").performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()

    // Verify Official Website button on Customize Dashboard footer
    composeRule.onNodeWithTag("customize_dashboard_grid")
      .performScrollToNode(hasTestTag("open_official_website_btn"))
    composeRule.onNodeWithTag("open_official_website_btn").assertIsDisplayed()

    // Verify General Settings screen shows Official Website + GitHub Update check
    composeRule.onNodeWithTag("customize_dashboard_grid")
      .performScrollToNode(hasTestTag("dashboard_card_GENERAL"))
    composeRule.onNodeWithTag("dashboard_card_GENERAL").assertIsDisplayed().performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("general_official_website_btn").assertIsDisplayed()
    composeRule.onNodeWithTag("check_updates_btn").assertIsDisplayed()
    composeRule.onNodeWithTag("studio_back_button").performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()

    // Verify Usage Breaker screen can be reached from Customize
    composeRule.onNodeWithTag("customize_dashboard_grid")
      .performScrollToNode(hasTestTag("dashboard_card_USAGE_BREAKER"))
    composeRule.onNodeWithTag("dashboard_card_USAGE_BREAKER").assertIsDisplayed().performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onNodeWithText("Usage Breaker").assertIsDisplayed()
    composeRule.onNodeWithTag("studio_back_button").performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()

    // Open Ready-Made UI Surfaces Grid (15 UIs)
    composeRule.onNodeWithTag("customize_dashboard_grid")
      .performScrollToNode(hasTestTag("dashboard_card_UI_SURFACES"))
    composeRule.onNodeWithTag("dashboard_card_UI_SURFACES").assertIsDisplayed().performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("ui_surfaces_grid").assertIsDisplayed()
  }

  @Test
  fun manifest_declaresZeroProtectedSpecialPermissions() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val pkgInfo = context.packageManager.getPackageInfo(
      context.packageName,
      android.content.pm.PackageManager.GET_PERMISSIONS,
    )
    val perms = pkgInfo.requestedPermissions?.toSet().orEmpty()
    assertTrue("Unexpected BIND_APPWIDGET permission", "android.permission.BIND_APPWIDGET" !in perms)
    assertTrue("Unexpected REQUEST_DELETE_PACKAGES permission", "android.permission.REQUEST_DELETE_PACKAGES" !in perms)
    assertTrue("Unexpected PACKAGE_USAGE_STATS permission", "android.permission.PACKAGE_USAGE_STATS" !in perms)
  }
}
