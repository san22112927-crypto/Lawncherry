package com.example.ui.components

import android.content.Context
import android.os.BatteryManager
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.Icon
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.*
import com.example.ui.theme.*
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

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
  modifier: Modifier = Modifier,
) {
  val context = LocalContext.current
  val visuals = remember(surface) { resolveLawncherVisuals(surface) }
  val batteryPct =
    remember(context) {
      val bm = context.getSystemService(Context.BATTERY_SERVICE) as? BatteryManager
      bm?.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)?.takeIf { it in 1..100 } ?: 86
    }
  val dayProgress =
    remember {
      val cal = Calendar.getInstance()
      ((cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE)) / 1440f).coerceIn(0.02f, 0.99f)
    }
  val formattedDate =
    remember {
      SimpleDateFormat("EEE, MMM d", Locale.getDefault()).format(Date())
    }
  val font = settings.appList.font.toFontFamily()
  val quickApps = remember(apps) { apps.take(5) }
  val startPad =
    if (settings.alphabetNav.enabled && settings.alphabetNav.position == AlphabetPosition.LEFT) 42.dp else 18.dp
  val endPad =
    if (settings.alphabetNav.enabled && settings.alphabetNav.position == AlphabetPosition.RIGHT) 42.dp else 18.dp

  // Subtle atmosphere overlay tailored per UI — keeps custom wallpaper legible & untouched
  val scrimBrush =
    remember(surface) {
      when (surface) {
        LauncherUiSurface.HUME_GLASS ->
          Brush.verticalGradient(listOf(Color.Transparent, Color(0x40070A0F), Color(0xAA080B10)))
        LauncherUiSurface.ZEST_CHARCOAL ->
          Brush.verticalGradient(listOf(Color(0x18121417), Color(0x55121417), Color(0xCC121417)))
        LauncherUiSurface.DOMORE_LIME ->
          Brush.verticalGradient(listOf(Color(0x100C0D0F), Color(0x550C0D0F), Color(0xD60C0D0F)))
      }
    }

  Box(
    modifier =
      modifier
        .fillMaxSize()
        .background(scrimBrush)
        .systemBarsPadding()
        .padding(start = startPad, end = endPad, top = 10.dp, bottom = 78.dp)
        .testTag("home_surface_stage_${surface.name}"),
  ) {
    when (surface) {
      LauncherUiSurface.HUME_GLASS ->
        HumeGlassHomeStage(
          visuals = visuals,
          dateLabel = formattedDate,
          batteryPct = batteryPct,
          playback = playback,
          quickApps = quickApps,
          font = font,
          onGetCachedIcon = onGetCachedIcon,
          onLaunchApp = onLaunchApp,
          onOpenAppList = onOpenAppList,
          onOpenLeftWidgets = onOpenLeftWidgets,
          modifier = Modifier.align(Alignment.BottomCenter),
        )

      LauncherUiSurface.ZEST_CHARCOAL ->
        ZestCharcoalHomeStage(
          visuals = visuals,
          dateLabel = formattedDate,
          batteryPct = batteryPct,
          dayProgress = dayProgress,
          playback = playback,
          quickApps = quickApps,
          font = font,
          onGetCachedIcon = onGetCachedIcon,
          onLaunchApp = onLaunchApp,
          onOpenAppList = onOpenAppList,
          onOpenLeftWidgets = onOpenLeftWidgets,
          modifier = Modifier.align(Alignment.BottomCenter),
        )

      LauncherUiSurface.DOMORE_LIME ->
        DoMoreLimeHomeStage(
          visuals = visuals,
          dateLabel = formattedDate,
          batteryPct = batteryPct,
          playback = playback,
          quickApps = quickApps,
          font = font,
          onGetCachedIcon = onGetCachedIcon,
          onLaunchApp = onLaunchApp,
          onOpenAppList = onOpenAppList,
          onOpenLeftWidgets = onOpenLeftWidgets,
          modifier = Modifier.align(Alignment.BottomCenter),
        )
    }
  }
}

@Composable
private fun HumeGlassHomeStage(
  visuals: LawncherVisualTokens,
  dateLabel: String,
  batteryPct: Int,
  playback: MediaPlaybackState,
  quickApps: List<InstalledApp>,
  font: androidx.compose.ui.text.font.FontFamily,
  onGetCachedIcon: (InstalledApp) -> ImageBitmap?,
  onLaunchApp: (InstalledApp) -> Unit,
  onOpenAppList: () -> Unit,
  onOpenLeftWidgets: () -> Unit,
  modifier: Modifier = Modifier,
) {
  // UI 1: Smoked dark glass deck, hairline white borders, ember-orange live indicator & rounded icon badges
  Column(
    modifier = modifier.fillMaxWidth(),
    verticalArrangement = Arrangement.spacedBy(10.dp),
  ) {
    // Translucent ambient control pill
    Surface(
      shape = visuals.heroShape,
      color = visuals.cardColor,
      modifier =
        Modifier.fillMaxWidth()
          .border(1.dp, visuals.borderColor, visuals.heroShape)
          .clickable(onClick = onOpenLeftWidgets),
    ) {
      Row(
        modifier = Modifier.padding(horizontal = 16.dp, vertical = 14.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp),
      ) {
        Box(
          contentAlignment = Alignment.Center,
          modifier =
            Modifier.size(40.dp)
              .clip(CircleShape)
              .background(visuals.accentColor.copy(alpha = 0.20f))
              .border(1.dp, visuals.accentColor.copy(alpha = 0.55f), CircleShape),
        ) {
          Icon(
            imageVector = if (playback.isPlaying) Icons.Rounded.GraphicEq else Icons.Rounded.Widgets,
            contentDescription = null,
            tint = visuals.accentColor,
            modifier = Modifier.size(20.dp),
          )
        }
        Column(modifier = Modifier.weight(1f)) {
          Text(
            text = if (playback.isPlaying && playback.title.isNotBlank()) playback.title else dateLabel,
            fontFamily = font,
            color = visuals.textPrimary,
            fontSize = 15.sp,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
          )
          Text(
            text =
              if (playback.isPlaying && playback.artist.isNotBlank()) playback.artist
              else "Tap then swipe left for Left Wing",
            color = visuals.textSecondary,
            fontSize = 11.5.sp,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
          )
        }
        Surface(
          shape = CircleShape,
          color = visuals.accentColor.copy(alpha = 0.16f),
          modifier = Modifier.border(0.75.dp, visuals.accentColor.copy(alpha = 0.45f), CircleShape),
        ) {
          Text(
            text = "$batteryPct%",
            color = visuals.secondaryAccent,
            fontSize = 11.sp,
            fontWeight = FontWeight.SemiBold,
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp),
          )
        }
      }
    }

    // Smoked glass quick dock
    if (quickApps.isNotEmpty()) {
      Surface(
        shape = visuals.cardShape,
        color = visuals.cardColor,
        modifier =
          Modifier.fillMaxWidth()
            .border(1.dp, visuals.borderColor, visuals.cardShape),
      ) {
        Row(
          modifier =
            Modifier.fillMaxWidth()
              .horizontalScroll(rememberScrollState())
              .padding(horizontal = 12.dp, vertical = 10.dp),
          horizontalArrangement = Arrangement.spacedBy(10.dp),
          verticalAlignment = Alignment.CenterVertically,
        ) {
          quickApps.forEach { app ->
            val icon = onGetCachedIcon(app)
            Column(
              horizontalAlignment = Alignment.CenterHorizontally,
              modifier =
                Modifier.width(56.dp)
                  .clip(RoundedCornerShape(16.dp))
                  .clickable { onLaunchApp(app) }
                  .padding(vertical = 4.dp),
            ) {
              Box(
                contentAlignment = Alignment.Center,
                modifier =
                  Modifier.size(42.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(Color.White.copy(alpha = 0.08f))
                    .border(0.75.dp, Color.White.copy(alpha = 0.14f), RoundedCornerShape(14.dp)),
              ) {
                if (icon != null) {
                  Image(
                    bitmap = icon,
                    contentDescription = app.displayName,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize().padding(4.dp).clip(RoundedCornerShape(10.dp)),
                  )
                } else {
                  Text(
                    text = app.displayName.take(1).uppercase(),
                    color = visuals.textPrimary,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.SemiBold,
                  )
                }
              }
              Spacer(Modifier.height(4.dp))
              Text(
                text = app.displayName,
                color = visuals.textSecondary,
                fontSize = 10.sp,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
              )
            }
          }
          Box(
            contentAlignment = Alignment.Center,
            modifier =
              Modifier.size(42.dp)
                .clip(CircleShape)
                .background(visuals.accentColor)
                .clickable(onClick = onOpenAppList),
          ) {
            Icon(
              imageVector = Icons.Rounded.Apps,
              contentDescription = "Open App Drawer",
              tint = visuals.onAccentColor,
              modifier = Modifier.size(20.dp),
            )
          }
        }
      }
    }
  }
}

@Composable
private fun ZestCharcoalHomeStage(
  visuals: LawncherVisualTokens,
  dateLabel: String,
  batteryPct: Int,
  dayProgress: Float,
  playback: MediaPlaybackState,
  quickApps: List<InstalledApp>,
  font: androidx.compose.ui.text.font.FontFamily,
  onGetCachedIcon: (InstalledApp) -> ImageBitmap?,
  onLaunchApp: (InstalledApp) -> Unit,
  onOpenAppList: () -> Unit,
  onOpenLeftWidgets: () -> Unit,
  modifier: Modifier = Modifier,
) {
  // UI 2: Matte charcoal bento, vivid amber-yellow hero card with circular progress ring, soft mint chip
  Column(
    modifier = modifier.fillMaxWidth(),
    verticalArrangement = Arrangement.spacedBy(10.dp),
  ) {
    Surface(
      shape = visuals.heroShape,
      color = visuals.heroCardColor,
      modifier = Modifier.fillMaxWidth().clickable(onClick = onOpenLeftWidgets),
    ) {
      Row(
        modifier = Modifier.padding(horizontal = 20.dp, vertical = 16.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
      ) {
        Column(modifier = Modifier.weight(1f)) {
          Text(
            text = dateLabel,
            color = visuals.heroMutedColor,
            fontSize = 12.sp,
            fontWeight = FontWeight.Medium,
          )
          Spacer(Modifier.height(2.dp))
          Text(
            text = if (playback.isPlaying && playback.title.isNotBlank()) playback.title else "Daily Flow",
            fontFamily = font,
            color = visuals.onHeroColor,
            fontSize = 20.sp,
            fontWeight = FontWeight.Bold,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
          )
          Spacer(Modifier.height(4.dp))
          Surface(
            shape = CircleShape,
            color = visuals.onHeroColor.copy(alpha = 0.12f),
          ) {
            Text(
              text = "Power $batteryPct%",
              style = TextStyle(fontFeatureSettings = "tnum"),
              color = visuals.onHeroColor,
              fontSize = 11.sp,
              fontWeight = FontWeight.SemiBold,
              modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
            )
          }
        }
        Spacer(Modifier.width(12.dp))
        // Signature circular progress ring
        Box(
          contentAlignment = Alignment.Center,
          modifier = Modifier.size(58.dp),
        ) {
          val trackColor = visuals.onHeroColor.copy(alpha = 0.18f)
          val ringColor = visuals.onHeroColor
          Canvas(modifier = Modifier.fillMaxSize()) {
            drawArc(
              color = trackColor,
              startAngle = 0f,
              sweepAngle = 360f,
              useCenter = false,
              style = Stroke(width = 7.dp.toPx(), cap = StrokeCap.Round),
            )
            drawArc(
              color = ringColor,
              startAngle = -90f,
              sweepAngle = dayProgress * 360f,
              useCenter = false,
              style = Stroke(width = 7.dp.toPx(), cap = StrokeCap.Round),
            )
          }
          Text(
            text = "${(dayProgress * 100).toInt()}%",
            style = TextStyle(fontFeatureSettings = "tnum"),
            color = visuals.onHeroColor,
            fontSize = 13.sp,
            fontWeight = FontWeight.ExtraBold,
          )
        }
      }
    }

    // Matte charcoal bento quick row + botanical mint Apps pill
    Row(
      modifier = Modifier.fillMaxWidth(),
      horizontalArrangement = Arrangement.spacedBy(8.dp),
      verticalAlignment = Alignment.CenterVertically,
    ) {
      quickApps.take(4).forEach { app ->
        val icon = onGetCachedIcon(app)
        Surface(
          shape = RoundedCornerShape(22.dp),
          color = visuals.cardColor,
          modifier =
            Modifier.weight(1f)
              .height(62.dp)
              .border(1.dp, visuals.borderColor, RoundedCornerShape(22.dp))
              .clickable { onLaunchApp(app) },
        ) {
          Column(
            modifier = Modifier.fillMaxSize().padding(horizontal = 4.dp, vertical = 6.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center,
          ) {
            if (icon != null) {
              Image(
                bitmap = icon,
                contentDescription = app.displayName,
                contentScale = ContentScale.Crop,
                modifier = Modifier.size(30.dp).clip(RoundedCornerShape(10.dp)),
              )
            } else {
              Text(
                text = app.displayName.take(1).uppercase(),
                color = visuals.accentColor,
                fontSize = 16.sp,
                fontWeight = FontWeight.Bold,
              )
            }
            Spacer(Modifier.height(2.dp))
            Text(
              text = app.displayName,
              color = visuals.textSecondary,
              fontSize = 9.5.sp,
              maxLines = 1,
              overflow = TextOverflow.Ellipsis,
            )
          }
        }
      }
      Surface(
        shape = RoundedCornerShape(22.dp),
        color = visuals.secondaryAccent,
        modifier =
          Modifier.size(width = 58.dp, height = 62.dp)
            .clickable(onClick = onOpenAppList),
      ) {
        Box(contentAlignment = Alignment.Center) {
          Icon(
            imageVector = Icons.Rounded.ArrowForward,
            contentDescription = "Open App Drawer",
            tint = visuals.onSecondaryAccent,
            modifier = Modifier.size(22.dp),
          )
        }
      }
    }
  }
}

@Composable
private fun DoMoreLimeHomeStage(
  visuals: LawncherVisualTokens,
  dateLabel: String,
  batteryPct: Int,
  playback: MediaPlaybackState,
  quickApps: List<InstalledApp>,
  font: androidx.compose.ui.text.font.FontFamily,
  onGetCachedIcon: (InstalledApp) -> ImageBitmap?,
  onLaunchApp: (InstalledApp) -> Unit,
  onOpenAppList: () -> Unit,
  onOpenLeftWidgets: () -> Unit,
  modifier: Modifier = Modifier,
) {
  // UI 3: Stark near-black architectural panels, electric lime action banner & crisp coral status indicator
  Column(
    modifier = modifier.fillMaxWidth(),
    verticalArrangement = Arrangement.spacedBy(8.dp),
  ) {
    // High-contrast top underline status bar
    Row(
      modifier = Modifier.fillMaxWidth().padding(horizontal = 2.dp),
      verticalAlignment = Alignment.CenterVertically,
      horizontalArrangement = Arrangement.SpaceBetween,
    ) {
      Column {
        Text(
          text = dateLabel.uppercase(Locale.getDefault()),
          color = visuals.textSecondary,
          fontSize = 10.sp,
          fontWeight = FontWeight.Bold,
          letterSpacing = 1.4.sp,
        )
        Box(
          modifier =
            Modifier.padding(top = 4.dp)
              .width(34.dp)
              .height(2.dp)
              .background(visuals.accentColor),
        )
      }
      Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp),
      ) {
        Box(
          modifier =
            Modifier.size(8.dp)
              .clip(CircleShape)
              .background(if (batteryPct <= 20) visuals.alertColor else visuals.accentColor),
        )
        Text(
          text = "$batteryPct%",
          style = TextStyle(fontFeatureSettings = "tnum"),
          color = visuals.textPrimary,
          fontSize = 12.sp,
          fontWeight = FontWeight.Bold,
        )
      }
    }

    // Crisp architectural app tiles
    if (quickApps.isNotEmpty()) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(6.dp),
      ) {
        quickApps.take(4).forEachIndexed { idx, app ->
          val icon = onGetCachedIcon(app)
          val highlighted = idx == 0
          Surface(
            shape = visuals.cardShape,
            color = visuals.cardColor,
            modifier =
              Modifier.weight(1f)
                .height(60.dp)
                .border(
                  width = if (highlighted) 1.5.dp else 1.dp,
                  color = if (highlighted) visuals.accentColor else visuals.borderColor,
                  shape = visuals.cardShape,
                )
                .clickable { onLaunchApp(app) },
          ) {
            Column(
              modifier = Modifier.fillMaxSize().padding(6.dp),
              horizontalAlignment = Alignment.CenterHorizontally,
              verticalArrangement = Arrangement.Center,
            ) {
              if (icon != null) {
                Image(
                  bitmap = icon,
                  contentDescription = app.displayName,
                  contentScale = ContentScale.Crop,
                  modifier = Modifier.size(26.dp).clip(RoundedCornerShape(6.dp)),
                )
              } else {
                Text(
                  text = app.displayName.take(1).uppercase(),
                  color = visuals.accentColor,
                  fontSize = 14.sp,
                  fontWeight = FontWeight.Black,
                )
              }
              Spacer(Modifier.height(3.dp))
              Text(
                text = app.displayName.uppercase(Locale.getDefault()),
                fontFamily = font,
                color = visuals.textPrimary,
                fontSize = 8.5.sp,
                fontWeight = FontWeight.Bold,
                letterSpacing = 0.5.sp,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
              )
            }
          }
        }
      }
    }

    // Signature electric-lime solid CTA banner
    Row(
      modifier = Modifier.fillMaxWidth(),
      horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
      Surface(
        shape = visuals.controlShape,
        color = visuals.accentColor,
        modifier = Modifier.weight(1f).height(44.dp).clickable(onClick = onOpenAppList),
      ) {
        Box(contentAlignment = Alignment.Center) {
          Text(
            text = if (playback.isPlaying && playback.title.isNotBlank()) playback.title.uppercase(Locale.getDefault()) else "OPEN APPS A–Z",
            color = visuals.onAccentColor,
            fontSize = 12.sp,
            fontWeight = FontWeight.Black,
            letterSpacing = 1.2.sp,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.padding(horizontal = 12.dp),
          )
        }
      }
      Surface(
        shape = visuals.controlShape,
        color = visuals.cardElevatedColor,
        modifier =
          Modifier.height(44.dp)
            .width(52.dp)
            .border(1.dp, visuals.borderColor, visuals.controlShape)
            .clickable(onClick = onOpenLeftWidgets),
      ) {
        Box(contentAlignment = Alignment.Center) {
          Icon(
            imageVector = Icons.Rounded.Widgets,
            contentDescription = "Open Left Wing",
            tint = visuals.textPrimary,
            modifier = Modifier.size(19.dp),
          )
        }
      }
    }
  }
}
