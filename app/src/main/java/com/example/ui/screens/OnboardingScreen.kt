package com.example.ui.screens

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.R
import com.example.model.LawncherDesignMode
import com.example.ui.components.LcCard
import com.example.ui.components.LcChip
import com.example.ui.components.LcPillButton
import com.example.ui.components.LcTone
import com.example.ui.theme.GlassSurface
import com.example.ui.theme.LcShapes
import com.example.ui.theme.LocalLawncher
import com.example.ui.theme.LocalLawncherDesignMode
import com.example.ui.theme.PillCta
import com.example.ui.theme.glass
import com.example.ui.theme.lawncher
import kotlinx.coroutines.launch

private data class OnboardingPage(
  val badge: String,
  val title: String,
  val subtitle: String,
  val accent: Color,
)

private val ONBOARDING_PAGES =
  listOf(
    OnboardingPage(
      badge = "TWO BUILT-IN INTERFACES",
      title = "Meet LAWNCHER",
      subtitle = "A calm, portrait-first home screen built around Ember Glass (default) and Lc Studio — switch anytime without losing your setup.",
      accent = Color(0xFFFF5A14),
    ),
    OnboardingPage(
      badge = "TAP THEN SWIPE UP",
      title = "Widget Closet & Clusters",
      subtitle = "Tap empty wallpaper space and swipe up within a second for your vertical Widget Closet, App Clusters, and upper-left Customize studio.",
      accent = Color(0xFFA78BFA),
    ),
    OnboardingPage(
      badge = "TAP THEN SWIPE LEFT",
      title = "Searchable A–Z App Drawer",
      subtitle = "Tap empty space and swipe left within a second for your ranked search bar, crisp A–Z scrubber, and custom-image Quick Access button.",
      accent = Color(0xFF34D399),
    ),
    OnboardingPage(
      badge = "CHOOSE YOUR LOOK",
      title = "Pick Your Interface",
      subtitle = "Start with translucent graphite Ember Glass or high-contrast charcoal Lc Studio. Both share all your clocks, fonts, icons & widgets.",
      accent = Color(0xFFC5F135),
    ),
  )

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun OnboardingScreen(
  audioEnabled: Boolean,
  onToggleAudio: (Boolean) -> Unit,
  onSkip: () -> Unit,
  onFinish: () -> Unit,
  designMode: LawncherDesignMode = LocalLawncherDesignMode.current,
  onSelectDesignMode: (LawncherDesignMode) -> Unit = {},
  modifier: Modifier = Modifier,
) {
  val pagerState = rememberPagerState(pageCount = { ONBOARDING_PAGES.size })
  val scope = rememberCoroutineScope()
  val isLc = designMode == LawncherDesignMode.ALTERNATIVE
  val lc = MaterialTheme.lawncher
  val tokens = LocalLawncher.current
  val activeAccent = if (isLc) lc.lime else tokens.accent
  val bgBrush =
    if (isLc) {
      Brush.verticalGradient(listOf(lc.bg, lc.card, lc.bg))
    } else {
      Brush.verticalGradient(listOf(Color(0xFF0A0B0E), Color(0xFF14161B), Color(0xFF0A0B0E)))
    }

  Box(
    modifier =
      modifier
        .fillMaxSize()
        .background(bgBrush)
        .systemBarsPadding()
        .testTag("onboarding_screen")
  ) {
    Column(
      modifier =
        Modifier.fillMaxSize()
          .widthIn(max = 600.dp)
          .align(Alignment.Center)
          .padding(horizontal = 24.dp, vertical = 16.dp),
      verticalArrangement = Arrangement.SpaceBetween,
    ) {
      // Top Control Row: Audio Mute Toggle + Skip CTA
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
      ) {
        if (isLc) {
          LcChip(
            text = if (audioEnabled) "Ambient On" else "Muted",
            selected = audioEnabled,
            tone = LcTone.Lime,
            leadingIcon = if (audioEnabled) Icons.Rounded.MusicNote else Icons.Rounded.MusicOff,
            onClick = { onToggleAudio(!audioEnabled) },
            modifier = Modifier.testTag("onboarding_audio_toggle"),
          )
        } else {
          Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            modifier =
              Modifier.defaultMinSize(minHeight = 48.dp)
                .clip(CircleShape)
                .glass(raised = audioEnabled, selected = audioEnabled, radius = 24.dp)
                .clickable(role = Role.Button) { onToggleAudio(!audioEnabled) }
                .padding(horizontal = 14.dp, vertical = 8.dp)
                .testTag("onboarding_audio_toggle"),
          ) {
            Icon(
              imageVector = if (audioEnabled) Icons.Rounded.MusicNote else Icons.Rounded.MusicOff,
              contentDescription = if (audioEnabled) "Mute intro audio" else "Play intro audio",
              tint = if (audioEnabled) activeAccent else Color.White.copy(alpha = 0.65f),
              modifier = Modifier.size(16.dp),
            )
            Text(
              text = if (audioEnabled) "Ambient On" else "Muted",
              color = Color.White.copy(alpha = 0.9f),
              fontSize = 12.sp,
              fontWeight = FontWeight.Medium,
            )
          }
        }

        TextButton(
          onClick = onSkip,
          modifier = Modifier.defaultMinSize(minHeight = 48.dp).testTag("onboarding_skip_btn"),
        ) {
          Text(
            "Skip",
            color = if (isLc) lc.muted else Color.White.copy(alpha = 0.78f),
            fontWeight = FontWeight.Medium,
          )
        }
      }

      // Main Illustrated Carousel (4 slides)
      HorizontalPager(
        state = pagerState,
        modifier = Modifier.weight(1f).fillMaxWidth(),
      ) { index ->
        val page = ONBOARDING_PAGES[index]
        val slideAccent = if (isLc) lc.lime else if (index == 0) activeAccent else page.accent
        Column(
          modifier = Modifier.fillMaxSize().padding(vertical = 8.dp),
          horizontalAlignment = Alignment.CenterHorizontally,
          verticalArrangement = Arrangement.Center,
        ) {
          OnboardingVisualCard(
            pageIndex = index,
            accent = slideAccent,
            isLc = isLc,
            designMode = designMode,
            onSelectDesignMode = onSelectDesignMode,
          )

          Spacer(Modifier.height(26.dp))

          Surface(
            shape = CircleShape,
            color = slideAccent.copy(alpha = 0.16f),
            modifier = Modifier.border(1.dp, slideAccent.copy(alpha = 0.42f), CircleShape),
          ) {
            Text(
              text = page.badge,
              color = slideAccent,
              fontSize = 10.sp,
              fontWeight = FontWeight.Bold,
              letterSpacing = 1.2.sp,
              modifier = Modifier.padding(horizontal = 12.dp, vertical = 5.dp),
            )
          }

          Spacer(Modifier.height(14.dp))

          Text(
            text = page.title,
            color = if (isLc) lc.ink else Color.White,
            fontSize = 26.sp,
            fontWeight = FontWeight.Bold,
            textAlign = TextAlign.Center,
          )

          Spacer(Modifier.height(10.dp))

          Text(
            text = page.subtitle,
            color = if (isLc) lc.muted else Color(0xFFB4B7BD),
            fontSize = 14.sp,
            lineHeight = 20.sp,
            textAlign = TextAlign.Center,
            modifier = Modifier.padding(horizontal = 8.dp),
          )
        }
      }

      // Bottom Progress Dots + Back / Next / Enter Controls
      Column(
        modifier = Modifier.fillMaxWidth().padding(bottom = 8.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
      ) {
        Row(
          horizontalArrangement = Arrangement.spacedBy(8.dp),
          verticalAlignment = Alignment.CenterVertically,
        ) {
          repeat(ONBOARDING_PAGES.size) { i ->
            val selected = pagerState.currentPage == i
            Box(
              modifier =
                Modifier.size(width = if (selected) 26.dp else 8.dp, height = 8.dp)
                  .clip(CircleShape)
                  .background(if (selected) activeAccent else Color.White.copy(alpha = 0.22f))
                  .clickable { scope.launch { pagerState.animateScrollToPage(i) } }
            )
          }
        }

        val isFirst = pagerState.currentPage == 0
        val isLast = pagerState.currentPage == ONBOARDING_PAGES.lastIndex

        Row(
          modifier = Modifier.fillMaxWidth(),
          verticalAlignment = Alignment.CenterVertically,
          horizontalArrangement = Arrangement.spacedBy(12.dp),
        ) {
          if (!isFirst) {
            if (isLc) {
              LcPillButton(
                text = "Back",
                onClick = { scope.launch { pagerState.animateScrollToPage(pagerState.currentPage - 1) } },
                tone = LcTone.SurfaceHigh,
                leadingIcon = Icons.AutoMirrored.Rounded.ArrowBack,
                modifier = Modifier.testTag("onboarding_back_btn"),
              )
            } else {
              Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.Center,
                modifier =
                  Modifier.defaultMinSize(minHeight = 52.dp)
                    .clip(CircleShape)
                    .glass(raised = false, radius = 28.dp)
                    .clickable(role = Role.Button) {
                      scope.launch { pagerState.animateScrollToPage(pagerState.currentPage - 1) }
                    }
                    .padding(horizontal = 18.dp, vertical = 12.dp)
                    .testTag("onboarding_back_btn"),
              ) {
                Icon(
                  Icons.AutoMirrored.Rounded.ArrowBack,
                  contentDescription = "Previous slide",
                  tint = Color.White,
                  modifier = Modifier.size(18.dp),
                )
                Spacer(Modifier.width(6.dp))
                Text("Back", color = Color.White, fontWeight = FontWeight.SemiBold)
              }
            }
          }

          AnimatedContent(
            targetState = isLast,
            transitionSpec = { fadeIn(tween(150)).togetherWith(fadeOut(tween(120))) },
            modifier = Modifier.weight(1f),
            label = "onboarding_cta",
          ) { last ->
            if (last) {
              if (isLc) {
                LcPillButton(
                  text = "Enter LAWNCHER",
                  onClick = onFinish,
                  tone = LcTone.Lime,
                  leadingIcon = Icons.Rounded.Check,
                  modifier = Modifier.fillMaxWidth().testTag("onboarding_finish_btn"),
                )
              } else {
                PillCta(
                  label = "Enter LAWNCHER",
                  icon = Icons.Rounded.Check,
                  onClick = onFinish,
                  modifier = Modifier.testTag("onboarding_finish_btn"),
                )
              }
            } else {
              if (isLc) {
                LcPillButton(
                  text = "Next",
                  onClick = { scope.launch { pagerState.animateScrollToPage(pagerState.currentPage + 1) } },
                  tone = LcTone.Lime,
                  leadingIcon = Icons.AutoMirrored.Rounded.ArrowForward,
                  modifier = Modifier.fillMaxWidth().testTag("onboarding_next_btn"),
                )
              } else {
                PillCta(
                  label = "Next",
                  icon = Icons.AutoMirrored.Rounded.ArrowForward,
                  onClick = { scope.launch { pagerState.animateScrollToPage(pagerState.currentPage + 1) } },
                  modifier = Modifier.testTag("onboarding_next_btn"),
                )
              }
            }
          }
        }
      }
    }
  }
}

@Composable
private fun OnboardingVisualCard(
  pageIndex: Int,
  accent: Color,
  isLc: Boolean,
  designMode: LawncherDesignMode,
  onSelectDesignMode: (LawncherDesignMode) -> Unit,
) {
  val content: @Composable ColumnScope.() -> Unit = {
    when (pageIndex) {
      0 -> {
        Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
          Image(
            painter = painterResource(R.drawable.lawncher_logo),
            contentDescription = "LAWNCHER Logo",
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxSize().clip(RoundedCornerShape(22.dp)),
          )
        }
      }
      1 -> {
        Column(verticalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxSize()) {
          Box(
            modifier =
              Modifier.fillMaxWidth()
                .height(64.dp)
                .clip(RoundedCornerShape(16.dp))
                .background(accent.copy(alpha = 0.16f))
                .border(1.dp, accent.copy(alpha = 0.42f), RoundedCornerShape(16.dp))
                .padding(12.dp),
            contentAlignment = Alignment.CenterStart,
          ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
              Icon(Icons.Rounded.Widgets, contentDescription = null, tint = accent, modifier = Modifier.size(20.dp))
              Text("Widget Closet", color = Color.White, fontSize = 13.sp, fontWeight = FontWeight.SemiBold)
            }
          }
          Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.weight(1f)) {
            Box(
              modifier =
                Modifier.weight(1f)
                  .fillMaxHeight()
                  .clip(RoundedCornerShape(16.dp))
                  .background(accent.copy(alpha = 0.18f))
                  .border(1.dp, Color.White.copy(alpha = 0.14f), RoundedCornerShape(16.dp)),
              contentAlignment = Alignment.Center,
            ) {
              Icon(Icons.Rounded.CalendarMonth, contentDescription = null, tint = accent, modifier = Modifier.size(24.dp))
            }
            Box(
              modifier =
                Modifier.weight(1f)
                  .fillMaxHeight()
                  .clip(RoundedCornerShape(16.dp))
                  .background(Color.White.copy(alpha = 0.08f))
                  .border(1.dp, Color.White.copy(alpha = 0.14f), RoundedCornerShape(16.dp)),
              contentAlignment = Alignment.Center,
            ) {
              Icon(Icons.Rounded.Tune, contentDescription = null, tint = Color.White.copy(alpha = 0.85f), modifier = Modifier.size(24.dp))
            }
          }
          Row(
            modifier =
              Modifier.fillMaxWidth()
                .clip(CircleShape)
                .background(Color.White.copy(alpha = 0.08f))
                .padding(horizontal = 12.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.Center,
          ) {
            Icon(Icons.Rounded.ArrowUpward, contentDescription = null, tint = accent, modifier = Modifier.size(16.dp))
            Spacer(Modifier.width(6.dp))
            Text("Tap, then swipe up", color = Color.White.copy(alpha = 0.88f), fontSize = 11.sp)
          }
        }
      }
      2 -> {
        Box(modifier = Modifier.fillMaxSize()) {
          Column(
            modifier = Modifier.fillMaxSize().padding(end = 18.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp),
          ) {
            Row(
              modifier =
                Modifier.fillMaxWidth()
                  .clip(CircleShape)
                  .background(Color.White.copy(alpha = 0.10f))
                  .border(1.dp, accent.copy(alpha = 0.45f), CircleShape)
                  .padding(horizontal = 10.dp, vertical = 7.dp),
              verticalAlignment = Alignment.CenterVertically,
              horizontalArrangement = Arrangement.spacedBy(6.dp),
            ) {
              Icon(Icons.Rounded.Search, contentDescription = null, tint = accent, modifier = Modifier.size(14.dp))
              Text("Search apps", color = Color.White.copy(alpha = 0.72f), fontSize = 11.sp)
            }
            listOf(92.dp, 74.dp, 108.dp, 82.dp).forEach { barWidth ->
              Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp),
              ) {
                Box(
                  modifier =
                    Modifier.size(22.dp)
                      .clip(RoundedCornerShape(7.dp))
                      .background(Color.White.copy(alpha = 0.14f))
                )
                Box(
                  modifier =
                    Modifier.height(8.dp)
                      .width(barWidth)
                      .clip(CircleShape)
                      .background(Color.White.copy(alpha = 0.7f))
                )
              }
            }
          }
          Box(
            modifier =
              Modifier.align(Alignment.CenterEnd)
                .width(4.dp)
                .height(140.dp)
                .clip(CircleShape)
                .background(accent.copy(alpha = 0.8f))
          )
          Box(
            modifier =
              Modifier.align(Alignment.BottomEnd)
                .size(34.dp)
                .clip(CircleShape)
                .background(accent),
            contentAlignment = Alignment.Center,
          ) {
            Icon(Icons.Rounded.Add, contentDescription = null, tint = Color(0xFF0A0B0D), modifier = Modifier.size(18.dp))
          }
        }
      }
      else -> {
        Column(
          verticalArrangement = Arrangement.spacedBy(12.dp),
          modifier = Modifier.fillMaxSize(),
        ) {
          LawncherDesignMode.entries.forEach { mode ->
            val selected = mode == designMode
            val modeAccent = if (mode == LawncherDesignMode.GLASS) Color(0xFFFF5A14) else Color(0xFFC5F135)
            val cardShape = if (mode == LawncherDesignMode.ALTERNATIVE) LcShapes.CardSmall else RoundedCornerShape(18.dp)
            Column(
              modifier =
                Modifier.fillMaxWidth()
                  .weight(1f)
                  .clip(cardShape)
                  .background(
                    if (selected) modeAccent.copy(alpha = 0.20f) else Color.White.copy(alpha = 0.06f)
                  )
                  .border(
                    width = if (selected) 1.5.dp else 1.dp,
                    color = if (selected) modeAccent else Color.White.copy(alpha = 0.14f),
                    shape = cardShape,
                  )
                  .clickable(role = Role.Button) { onSelectDesignMode(mode) }
                  .padding(horizontal = 14.dp, vertical = 12.dp)
                  .testTag("onboarding_mode_${mode.name}"),
              verticalArrangement = Arrangement.Center,
            ) {
              Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
              ) {
                Row(
                  verticalAlignment = Alignment.CenterVertically,
                  horizontalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                  Box(
                    Modifier.size(12.dp).clip(CircleShape).background(modeAccent)
                  )
                  Text(
                    mode.displayName,
                    color = Color.White,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Bold,
                  )
                }
                if (selected) {
                  Icon(Icons.Rounded.CheckCircle, contentDescription = "Selected interface", tint = modeAccent, modifier = Modifier.size(18.dp))
                }
              }
              Spacer(Modifier.height(4.dp))
              Text(
                mode.tagline,
                color = Color.White.copy(alpha = 0.72f),
                fontSize = 11.sp,
                lineHeight = 14.sp,
              )
            }
          }
        }
      }
    }
  }

  if (isLc) {
    LcCard(
      modifier = Modifier.size(width = 250.dp, height = 264.dp),
      tone = LcTone.SurfaceHigh,
      contentPadding = 18.dp,
      content = content,
    )
  } else {
    GlassSurface(
      modifier = Modifier.size(width = 250.dp, height = 264.dp),
      raised = true,
      radius = 28.dp,
      contentPadding = PaddingValues(18.dp),
      content = content,
    )
  }
}
