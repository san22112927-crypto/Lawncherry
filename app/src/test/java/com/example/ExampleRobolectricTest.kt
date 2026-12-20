package com.example

import android.content.Context
import android.content.Intent
import androidx.compose.ui.test.assertCountEquals
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.click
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

    // Main wing is completely blank across all UIs: no Customize button, no surface stage cards, no widgets
    composeRule.onAllNodesWithTag("home_customize_button").assertCountEquals(0)
    composeRule.onAllNodesWithTag("home_surface_stage_HUME_GLASS").assertCountEquals(0)
    composeRule.onAllNodesWithTag("home_surface_stage_ZEST_CHARCOAL").assertCountEquals(0)
    composeRule.onAllNodesWithTag("home_surface_stage_DOMORE_LIME").assertCountEquals(0)

    // Bare swipe right without tapping first must NOT open Left Wing
    composeRule.onNodeWithTag("home_screen").performTouchInput { swipeRight() }
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onAllNodesWithTag("folders_drawer_overlay").assertCountEquals(0)

    // Bidirectional Left Wing gesture (RIGHT): tap anywhere on wallpaper, then within 1s swipe RIGHT anywhere
    composeRule.onAllNodesWithTag("left_closet_handle").assertCountEquals(0)
    composeRule.onNodeWithTag("home_screen").performTouchInput { click(center) }
    composeRule.mainClock.advanceTimeBy(250L)
    composeRule.onNodeWithTag("home_screen").performTouchInput { swipeRight() }
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("folders_drawer_overlay").assertIsDisplayed()

    // Close Left Wing and verify LEFT direction also opens Left Wing after a tap
    composeRule.onNodeWithTag("folders_drawer_overlay").performTouchInput { swipeLeft() }
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitUntil(timeoutMillis = 5_000L) {
      composeRule.onAllNodes(hasTestTag("folders_drawer_overlay")).fetchSemanticsNodes().isEmpty()
    }
    composeRule.mainClock.advanceTimeBy(1200L)
    composeRule.onNodeWithTag("home_screen").performTouchInput { click(center) }
    composeRule.mainClock.advanceTimeBy(250L)
    composeRule.onNodeWithTag("home_screen").performTouchInput { swipeLeft() }
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()
    composeRule.onNodeWithTag("folders_drawer_overlay").assertIsDisplayed()

    // Verify Customize button is in the upper left wing and top header buttons do not overlap
    composeRule.onNodeWithTag("left_panel_customize_btn").assertIsDisplayed()
    val customizeBtnBounds = composeRule.onNodeWithTag("left_panel_customize_btn").getUnclippedBoundsInRoot()
    val addBtnBounds = composeRule.onNodeWithTag("left_panel_add_widget_btn").getUnclippedBoundsInRoot()
    val closeBtnBounds = composeRule.onNodeWithTag("close_folders_drawer_btn").getUnclippedBoundsInRoot()
    assertTrue(
      "Expected Customize (${customizeBtnBounds.right}) and Close (${closeBtnBounds.left}) header controls not to overlap",
      customizeBtnBounds.right <= closeBtnBounds.left,
    )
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

    // Ensure >1s has elapsed so bare leftward swipe opens the Right Wing A-Z App List Overlay directly
    composeRule.mainClock.advanceTimeBy(1200L)
    composeRule.onNodeWithTag("home_screen").performTouchInput { swipeLeft() }
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitUntil(timeoutMillis = 5_000L) {
      composeRule.onAllNodes(hasTestTag("app_list_overlay")).fetchSemanticsNodes().isNotEmpty()
    }
    composeRule.onNodeWithTag("app_list_overlay").assertIsDisplayed()
    composeRule.onAllNodesWithTag("close_app_list_button").assertCountEquals(0)
    composeRule.onAllNodesWithTag("app_search_input").assertCountEquals(0)
    composeRule.onAllNodes(hasText("Applications")).assertCountEquals(0)

    // Open Settings & Customize under the 'S' section block -> launches standalone CustomizeActivity
    composeRule.onNodeWithTag("app_drawer_list")
      .performScrollToNode(hasTestTag("open_customize_button"))
    composeRule.onNodeWithText("Safety & Wellbeing").assertIsDisplayed()
    composeRule.onNodeWithText("Settings & Customize").assertIsDisplayed()
    composeRule.onNodeWithTag("open_customize_button").assertIsDisplayed().performClick()
    composeRule.mainClock.advanceTimeBy(300L)
    composeRule.waitForIdle()

    val launchedCustomizeIntent =
      org.robolectric.Shadows.shadowOf(composeRule.activity).nextStartedActivity
    assertNotNull("Expected clicking Settings & Customize to launch CustomizeActivity", launchedCustomizeIntent)
    assertEquals(CustomizeActivity::class.java.name, launchedCustomizeIntent?.component?.className)
  }

  @Test
  fun manifest_declaresZeroProtectedSpecialPermissionsAndConfiguresCustomizeActivityForRecents() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val pkgInfo = context.packageManager.getPackageInfo(
      context.packageName,
      android.content.pm.PackageManager.GET_PERMISSIONS or android.content.pm.PackageManager.GET_ACTIVITIES,
    )
    val perms = pkgInfo.requestedPermissions?.toSet().orEmpty()
    assertTrue("Unexpected BIND_APPWIDGET permission", "android.permission.BIND_APPWIDGET" !in perms)
    assertTrue("Expected REQUEST_DELETE_PACKAGES normal permission for uninstall flow", "android.permission.REQUEST_DELETE_PACKAGES" in perms)
    assertTrue("Unexpected PACKAGE_USAGE_STATS permission", "android.permission.PACKAGE_USAGE_STATS" !in perms)

    val customizeActivityInfo =
      pkgInfo.activities?.firstOrNull { it.name == CustomizeActivity::class.java.name }
    assertNotNull("CustomizeActivity must be registered in AndroidManifest", customizeActivityInfo)
    assertTrue(
      "CustomizeActivity should use a dedicated taskAffinity so it can appear independently in Recent Apps",
      customizeActivityInfo?.taskAffinity?.endsWith(".customize") == true,
    )
    assertTrue(
      "CustomizeActivity must not be excluded from Recents",
      (customizeActivityInfo?.flags?.and(android.content.pm.ActivityInfo.FLAG_EXCLUDE_FROM_RECENTS) ?: 0) == 0,
    )
  }
}
