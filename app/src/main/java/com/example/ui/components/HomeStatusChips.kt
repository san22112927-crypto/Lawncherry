package com.example.ui.components

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.text.format.DateUtils
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.BatteryChargingFull
import androidx.compose.material.icons.rounded.BatteryFull
import androidx.compose.material.icons.rounded.CalendarToday
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import com.example.ui.theme.StatChip
import kotlinx.coroutines.delay

/**
 * Date + battery pills for the Home screen. No permissions needed: the battery level comes from the
 * sticky ACTION_BATTERY_CHANGED broadcast, registered only while this composable is on screen.
 */
@Composable
fun HomeStatusChips(modifier: Modifier = Modifier) {
  val context = LocalContext.current

  var nowMillis by remember { mutableLongStateOf(System.currentTimeMillis()) }
  LaunchedEffect(Unit) {
    while (true) {
      nowMillis = System.currentTimeMillis()
      delay(60_000L - (nowMillis % 60_000L))
    }
  }

  var batteryPercent by remember { mutableIntStateOf(-1) }
  var charging by remember { mutableStateOf(false) }
  DisposableEffect(context) {
    fun applyBattery(intent: Intent?) {
      if (intent == null) return
      val level = intent.getIntExtra(BatteryManager.EXTRA_LEVEL, -1)
      val scale = intent.getIntExtra(BatteryManager.EXTRA_SCALE, -1)
      if (level >= 0 && scale > 0) batteryPercent = (level * 100) / scale
      val status = intent.getIntExtra(BatteryManager.EXTRA_STATUS, -1)
      charging = status == BatteryManager.BATTERY_STATUS_CHARGING || status == BatteryManager.BATTERY_STATUS_FULL
    }
    val receiver =
      object : BroadcastReceiver() {
        override fun onReceive(c: Context?, intent: Intent?) = applyBattery(intent)
      }
    // Sticky broadcast: registerReceiver returns the current state immediately.
    applyBattery(context.registerReceiver(receiver, IntentFilter(Intent.ACTION_BATTERY_CHANGED)))
    onDispose { runCatching { context.unregisterReceiver(receiver) } }
  }

  val dateText =
    remember(nowMillis) {
      DateUtils.formatDateTime(
        context,
        nowMillis,
        DateUtils.FORMAT_SHOW_DATE or DateUtils.FORMAT_NO_YEAR or DateUtils.FORMAT_ABBREV_MONTH,
      )
    }

  Row(
    modifier = modifier.statusBarsPadding().padding(start = 16.dp, end = 16.dp, top = 8.dp),
    horizontalArrangement = Arrangement.spacedBy(6.dp),
  ) {
    StatChip(icon = Icons.Rounded.CalendarToday, text = dateText)
    if (batteryPercent >= 0) {
      StatChip(
        icon = if (charging) Icons.Rounded.BatteryChargingFull else Icons.Rounded.BatteryFull,
        text = "$batteryPercent%",
      )
    }
  }
}
