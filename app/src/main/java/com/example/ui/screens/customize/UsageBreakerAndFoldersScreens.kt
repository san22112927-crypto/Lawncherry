package com.example.ui.screens.customize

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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.model.AppFolder
import com.example.viewmodel.LauncherUiState
import com.example.viewmodel.LauncherViewModel
import kotlin.math.roundToInt
import kotlinx.coroutines.launch

@Composable
fun UsageBreakerSettingsScreen(
  state: LauncherUiState,
  viewModel: LauncherViewModel,
  onBack: () -> Unit,
) {
  val scope = rememberCoroutineScope()
  val cfg = state.settings.usageBreaker
  val onBreak = cfg.globalBreakUntilMillis > System.currentTimeMillis()
  var editingPkg by remember { mutableStateOf<String?>(null) }

  StudioScaffold(title = "Usage Breaker", onBack = onBack) {
    StudioCard(
      title = "Digital Wellbeing & Mindful Friction",
      subtitle = "Track daily launcher pauses and enforce gentle breathing countdowns before opening distracting apps—with zero invasive system permissions.",
    ) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
      ) {
        Text(
          text = "On-Device Mindful Shield Active",
          color = MaterialTheme.colorScheme.secondary,
          fontWeight = FontWeight.Medium,
          modifier = Modifier.weight(1f),
        )
        Surface(shape = RoundedCornerShape(999.dp), color = MaterialTheme.colorScheme.secondaryContainer) {
          Text(
            text = "Private • Local",
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.onSecondaryContainer,
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
          )
        }
      }

      LabeledSwitchRow(
        label = "Enable Usage Breaker Interventions",
        checked = cfg.enabled,
        onCheckedChange = { v ->
          scope.launch { viewModel.settingsRepo.updateUsageBreaker { it.copy(enabled = v) } }
        },
      )

      LabeledSliderRow(
        label = "Mindful Pause Countdown",
        value = cfg.pauseDelaySeconds.toFloat(),
        valueRange = 2f..20f,
        valueDisplay = "${cfg.pauseDelaySeconds}s",
        onValueChange = { v ->
          scope.launch { viewModel.settingsRepo.updateUsageBreaker { it.copy(pauseDelaySeconds = v.roundToInt()) } }
        },
      )

      LabeledSliderRow(
        label = "Daily Screen Goal",
        value = cfg.dailyScreenGoalMinutes.toFloat(),
        valueRange = 30f..360f,
        valueDisplay = "${cfg.dailyScreenGoalMinutes}m",
        onValueChange = { v ->
          scope.launch { viewModel.settingsRepo.updateUsageBreaker { it.copy(dailyScreenGoalMinutes = v.roundToInt()) } }
        },
      )

      Button(
        onClick = { if (onBreak) viewModel.clearGlobalUsageBreak() else viewModel.startGlobalUsageBreak(15) },
        modifier = Modifier.fillMaxWidth(),
      ) {
        Icon(Icons.Rounded.Shield, contentDescription = null)
        Spacer(Modifier.width(8.dp))
        Text(if (onBreak) "End 15-Minute Mindful Break" else "Start 15-Minute Mindful Break")
      }
    }

    StudioCard(title = "Apps & Daily Limits", subtitle = "Tap any app to configure a mindful launch pause or daily time limit.") {
      val appsByPkg = remember(state.allApps) { state.allApps.associateBy { it.packageName } }
      state.usageSummaries.take(35).forEach { summary ->
        val appItem = appsByPkg[summary.packageName]
        val displayName = appItem?.displayName ?: summary.packageName.substringAfterLast('.')
        val rule = summary.rule
        Row(
          modifier =
            Modifier.fillMaxWidth()
              .clip(RoundedCornerShape(12.dp))
              .clickable { editingPkg = summary.packageName }
              .padding(vertical = 8.dp, horizontal = 6.dp),
          horizontalArrangement = Arrangement.SpaceBetween,
          verticalAlignment = Alignment.CenterVertically,
        ) {
          Column(modifier = Modifier.weight(1f)) {
            Text(displayName, fontWeight = FontWeight.Medium, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text(
              text =
                if (rule != null) "Limit: ${rule.dailyLimitMinutes}m • Pause: ${if (rule.mindfulPauseEnabled) "On" else "Off"}"
                else "No limit set",
              style = MaterialTheme.typography.bodySmall,
              color = if (rule != null) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant,
            )
          }
          Text(
            text = "${summary.minutesUsedToday}m today",
            style = MaterialTheme.typography.labelLarge,
          )
        }
        HorizontalDivider(color = MaterialTheme.colorScheme.outline)
      }
    }
  }

  editingPkg?.let { pkg ->
    val existing = state.usageSummaries.firstOrNull { it.packageName == pkg }?.rule
    var limitMin by remember(pkg) { mutableFloatStateOf((existing?.dailyLimitMinutes ?: 30).toFloat()) }
    var pauseOn by remember(pkg) { mutableStateOf(existing?.mindfulPauseEnabled ?: true) }
    AlertDialog(
      onDismissRequest = { editingPkg = null },
      title = { Text("Guard App") },
      text = {
        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
          LabeledSliderRow(
            label = "Daily Limit",
            value = limitMin,
            valueRange = 5f..180f,
            valueDisplay = "${limitMin.roundToInt()} min",
            onValueChange = { limitMin = it },
          )
          LabeledSwitchRow(
            label = "Mindful Countdown Before Opening",
            checked = pauseOn,
            onCheckedChange = { pauseOn = it },
          )
        }
      },
      confirmButton = {
        TextButton(
          onClick = {
            viewModel.setUsageRule(pkg, limitMin.roundToInt(), pauseOn)
            editingPkg = null
          }
        ) { Text("Save Rule") }
      },
      dismissButton = {
        Row {
          if (existing != null) {
            TextButton(onClick = { viewModel.removeUsageRule(pkg); editingPkg = null }) { Text("Remove") }
          }
          TextButton(onClick = { editingPkg = null }) { Text("Cancel") }
        }
      },
    )
  }
}

@Composable
fun AppFoldersSettingsScreen(
  state: LauncherUiState,
  viewModel: LauncherViewModel,
  onBack: () -> Unit,
) {
  var showCreateDialog by remember { mutableStateOf(false) }
  var editingAppsForFolder by remember { mutableStateOf<AppFolder?>(null) }

  StudioScaffold(
    title = "App Folders Studio",
    onBack = onBack,
    actions = {
      IconButton(onClick = { showCreateDialog = true }) {
        Icon(Icons.Rounded.CreateNewFolder, contentDescription = "Create folder")
      }
    },
  ) {
    StudioCard(
      title = "Left-Edge App Folders & Widget Cards",
      subtitle = "Swipe inward from the left edge on Home to open your customizable folders, or pin any folder directly onto Home.",
    ) {
      Button(onClick = { showCreateDialog = true }, modifier = Modifier.fillMaxWidth()) {
        Icon(Icons.Rounded.Add, contentDescription = null)
        Spacer(Modifier.width(8.dp))
        Text("Create New App Folder")
      }
    }

    state.folders.forEach { folder ->
      StudioCard(
        title = folder.name,
        subtitle = "${folder.packages.size} apps • ${folder.columns} columns • ${folder.cardHeightDp.roundToInt()}dp height",
      ) {
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
          FilledTonalButton(onClick = { editingAppsForFolder = folder }, modifier = Modifier.weight(1f)) {
            Text("Edit Apps")
          }
          OutlinedButton(onClick = { viewModel.pinFolderAsHomeWidget(folder) }, modifier = Modifier.weight(1f)) {
            Text("Pin Widget")
          }
          IconButton(onClick = { viewModel.deleteFolder(folder.id) }) {
            Icon(Icons.Rounded.DeleteOutline, contentDescription = "Delete folder")
          }
        }

        ChipSelectorRow(
          label = "Grid Columns",
          options = listOf(2, 3, 4),
          selected = folder.columns,
          labelProvider = { "$it Cols" },
          onSelect = { cols -> viewModel.updateFolder(folder.copy(columns = cols)) },
        )
        LabeledSliderRow(
          label = "Card Width",
          value = folder.cardWidthFraction * 100f,
          valueRange = 45f..100f,
          valueDisplay = "${(folder.cardWidthFraction * 100).roundToInt()}%",
          onValueChange = { v -> viewModel.updateFolder(folder.copy(cardWidthFraction = v / 100f)) },
        )
        LabeledSliderRow(
          label = "Card Height",
          value = folder.cardHeightDp,
          valueRange = 110f..340f,
          valueDisplay = "${folder.cardHeightDp.roundToInt()} dp",
          onValueChange = { v -> viewModel.updateFolder(folder.copy(cardHeightDp = v)) },
        )
        LabeledSliderRow(
          label = "Icon Size",
          value = folder.iconSizeDp,
          valueRange = 26f..58f,
          valueDisplay = "${folder.iconSizeDp.roundToInt()} dp",
          onValueChange = { v -> viewModel.updateFolder(folder.copy(iconSizeDp = v)) },
        )
        LabeledSliderRow(
          label = "Corner Radius",
          value = folder.cornerRadiusDp,
          valueRange = 0f..34f,
          valueDisplay = "${folder.cornerRadiusDp.roundToInt()} dp",
          onValueChange = { v -> viewModel.updateFolder(folder.copy(cornerRadiusDp = v)) },
        )
        LabeledSliderRow(
          label = "Card Opacity",
          value = folder.bgAlpha * 100f,
          valueRange = 15f..95f,
          valueDisplay = "${(folder.bgAlpha * 100).roundToInt()}%",
          onValueChange = { v -> viewModel.updateFolder(folder.copy(bgAlpha = v / 100f)) },
        )
        ColorSwatchRow(
          label = "Folder Background Color",
          selectedArgb = folder.bgColorArgb,
          onSelect = { c -> viewModel.updateFolder(folder.copy(bgColorArgb = c)) },
        )
        ColorSwatchRow(
          label = "Folder Accent Color",
          selectedArgb = folder.accentColorArgb,
          onSelect = { c -> viewModel.updateFolder(folder.copy(accentColorArgb = c)) },
        )
        LabeledSwitchRow(
          label = "Show App Names",
          checked = folder.showLabels,
          onCheckedChange = { v -> viewModel.updateFolder(folder.copy(showLabels = v)) },
        )
      }
    }
  }

  if (showCreateDialog) {
    var name by remember { mutableStateOf("") }
    AlertDialog(
      onDismissRequest = { showCreateDialog = false },
      title = { Text("Create App Folder") },
      text = {
        OutlinedTextField(value = name, onValueChange = { name = it }, label = { Text("Folder Name (e.g. Games, Work)") }, singleLine = true)
      },
      confirmButton = {
        TextButton(
          onClick = {
            viewModel.createFolder(name.ifBlank { "Custom Folder" }, state.visibleApps.take(4).map { it.packageName })
            showCreateDialog = false
          }
        ) { Text("Create") }
      },
      dismissButton = { TextButton(onClick = { showCreateDialog = false }) { Text("Cancel") } },
    )
  }

  editingAppsForFolder?.let { folder ->
    var selectedPkgs by remember(folder.id) { mutableStateOf(folder.packages.toSet()) }
    AlertDialog(
      onDismissRequest = { editingAppsForFolder = null },
      title = { Text("Apps in ${folder.name}") },
      text = {
        LazyColumn(modifier = Modifier.height(340.dp)) {
          items(state.allApps, key = { it.key }) { appItem ->
            val checked = appItem.packageName in selectedPkgs
            LabeledSwitchRow(
              label = appItem.displayName,
              checked = checked,
              onCheckedChange = { isChecked ->
                selectedPkgs =
                  if (isChecked) selectedPkgs + appItem.packageName
                  else selectedPkgs - appItem.packageName
              },
            )
          }
        }
      },
      confirmButton = {
        TextButton(
          onClick = {
            viewModel.updateFolder(folder.copy(packages = selectedPkgs.toList()))
            editingAppsForFolder = null
          }
        ) { Text("Save") }
      },
      dismissButton = { TextButton(onClick = { editingAppsForFolder = null }) { Text("Cancel") } },
    )
  }
}
