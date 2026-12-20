package com.example.ui.screens.customize

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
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
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.ui.studio.*

private val StudioAccentSwatches: List<Long> = listOf(
  0xFFFF5A14, 0xFFD9381E, 0xFFF5A623, 0xFFF7C52B, 0xFF9AE635,
  0xFF2D6A4F, 0xFF34D399, 0xFF2DD4BF, 0xFF0284C7, 0xFF2351F5,
  0xFF818CF8, 0xFFE89B87, 0xFFB55233, 0xFFC5F135, 0xFFFAFAFA,
)

@Composable
fun StudioLeftWingPreviewCard(
  config: ModularStudioConfig,
  label: String,
  modifier: Modifier = Modifier,
) {
  val sys = StudioDesignSystems.findById(config.baseSystemId)
  val cardShape = studioShape(config.card.cornerRadiusDp.coerceAtMost(24f), config.card.layout)
  val ink = config.typography.inkColorArgb.toStudioColor()
  val muted = config.typography.mutedColorArgb.toStudioColor()
  val accent = config.button.fillColorArgb.toStudioColor()

  Column(
    modifier = modifier
      .clip(cardShape)
      .background(studioBackgroundBrush(config))
      .border(1.dp, config.card.borderColorArgb.toStudioColor(), cardShape)
      .padding(horizontal = 12.dp, vertical = 10.dp),
    verticalArrangement = Arrangement.spacedBy(6.dp),
  ) {
    Row(
      modifier = Modifier.fillMaxWidth(),
      horizontalArrangement = Arrangement.SpaceBetween,
      verticalAlignment = Alignment.CenterVertically,
    ) {
      Column(modifier = Modifier.weight(1f)) {
        Text(
          text = label,
          fontSize = 10.sp,
          fontWeight = FontWeight.Bold,
          color = accent,
          maxLines = 1,
        )
        Text(
          text = sys.name,
          fontFamily = studioFontFamily(config.typography.displayFontName),
          fontSize = 13.sp,
          fontWeight = FontWeight.Bold,
          color = ink,
          maxLines = 1,
          overflow = TextOverflow.Ellipsis,
        )
      }
      Text(
        text = if (config.mixedCount() > 0) "${config.mixedCount()} mixed" else sys.family,
        fontSize = 10.sp,
        color = muted,
      )
    }

    ModularStudioClockBanner(config = config)

    ModularStudioCard(config = config) {
      Text(
        text = if (config.typography.uppercaseHeadings) "DAILY CLUSTER" else "Daily Cluster",
        fontFamily = studioFontFamily(config.typography.displayFontName),
        fontSize = 11.sp,
        fontWeight = FontWeight.SemiBold,
        color = ink,
      )
      Spacer(Modifier.height(4.dp))
      Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.fillMaxWidth()) {
        listOf("Cam", "Chat", "Note", "Map").forEach { app ->
          Box(
            modifier = Modifier
              .weight(1f)
              .height(26.dp)
              .clip(RoundedCornerShape(config.button.cornerRadiusDp.coerceIn(2f, 12f).dp))
              .background(config.card.elevatedColorArgb.toStudioColor())
              .border(1.dp, config.card.borderColorArgb.toStudioColor(), RoundedCornerShape(config.button.cornerRadiusDp.coerceIn(2f, 12f).dp)),
            contentAlignment = Alignment.Center,
          ) {
            Text(app, fontSize = 10.sp, color = ink, fontWeight = FontWeight.Medium)
          }
        }
      }
    }

    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.fillMaxWidth()) {
      ModularStudioButton("Widgets", config, {}, primary = false, modifier = Modifier.weight(1f))
      ModularStudioButton("Clusters", config, {}, primary = true, modifier = Modifier.weight(1f))
    }
  }
}

@Composable
fun StudioDesignsGallerySection(
  draftConfig: ModularStudioConfig,
  onSelectPreview: (StudioDesignSystem) -> Unit,
  onApplyNow: (StudioDesignSystem) -> Unit,
) {
  var polarityFilter by remember { mutableStateOf("All") } // All, Dark, Light
  val filtered = remember(polarityFilter) {
    when (polarityFilter) {
      "Dark" -> StudioDesignSystems.All.filter { !it.isLight }
      "Light" -> StudioDesignSystems.All.filter { it.isLight }
      else -> StudioDesignSystems.All
    }
  }

  Column(verticalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
      listOf("All", "Dark", "Light").forEach { label ->
        FilterChip(
          selected = polarityFilter == label,
          onClick = { polarityFilter = label },
          label = { Text(label, fontSize = 12.sp) },
          shape = CircleShape,
        )
      }
    }

    filtered.forEach { system ->
      val isSelected = draftConfig.baseSystemId == system.id
      val sysCfg = system.config
      val shape = studioShape(sysCfg.card.cornerRadiusDp.coerceAtMost(20f), sysCfg.card.layout)
      Column(
        modifier = Modifier
          .fillMaxWidth()
          .clip(shape)
          .background(studioBackgroundBrush(sysCfg))
          .border(
            width = if (isSelected) 2.dp else 1.dp,
            color = if (isSelected) sysCfg.button.fillColorArgb.toStudioColor() else sysCfg.card.borderColorArgb.toStudioColor(),
            shape = shape,
          )
          .clickable { onSelectPreview(system) }
          .padding(14.dp)
          .testTag("studio_design_${system.id}"),
        verticalArrangement = Arrangement.spacedBy(8.dp),
      ) {
        Row(
          modifier = Modifier.fillMaxWidth(),
          horizontalArrangement = Arrangement.SpaceBetween,
          verticalAlignment = Alignment.CenterVertically,
        ) {
          Column(modifier = Modifier.weight(1f)) {
            Text(
              text = "${system.number.toString().padStart(2, '0')} · ${system.family} · ${if (system.isLight) "Light" else "Dark"}",
              fontSize = 10.sp,
              fontWeight = FontWeight.SemiBold,
              color = sysCfg.button.fillColorArgb.toStudioColor(),
            )
            Text(
              text = system.name,
              fontFamily = studioFontFamily(sysCfg.typography.displayFontName),
              fontSize = 16.sp,
              fontWeight = FontWeight.Bold,
              color = sysCfg.typography.inkColorArgb.toStudioColor(),
            )
            Text(
              text = system.tagline,
              fontFamily = studioFontFamily(sysCfg.typography.bodyFontName),
              fontSize = 11.sp,
              color = sysCfg.typography.mutedColorArgb.toStudioColor(),
              maxLines = 2,
              overflow = TextOverflow.Ellipsis,
            )
          }
          Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            ModularStudioButton("Preview", sysCfg, { onSelectPreview(system) }, primary = false)
            ModularStudioButton(if (isSelected) "Active" else "Apply", sysCfg, { onApplyNow(system) }, primary = true)
          }
        }
      }
    }
  }
}

@Composable
fun StudioMixInspectorSection(
  draftConfig: ModularStudioConfig,
  onUpdateDraft: (ModularStudioConfig) -> Unit,
) {
  var activeCategory by remember { mutableStateOf(StudioCategoryId.BACKGROUND) }

  Column(verticalArrangement = Arrangement.spacedBy(12.dp), modifier = Modifier.fillMaxWidth()) {
    LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
      items(StudioCategoryId.entries, key = { it.name }) { cat ->
        FilterChip(
          selected = activeCategory == cat,
          onClick = { activeCategory = cat },
          label = { Text(cat.shortLabel, fontSize = 12.sp) },
          shape = CircleShape,
        )
      }
    }

    // Mix current module from any of the 20 designs
    Row(
      modifier = Modifier.fillMaxWidth(),
      horizontalArrangement = Arrangement.SpaceBetween,
      verticalAlignment = Alignment.CenterVertically,
    ) {
      Text(
        text = "Mix ${activeCategory.label} from any design",
        style = MaterialTheme.typography.labelLarge,
        fontWeight = FontWeight.SemiBold,
      )
      TextButton(onClick = { onUpdateDraft(StudioDesignSystems.resetModule(draftConfig, activeCategory)) }) {
        Text("Reset Module", fontSize = 11.sp)
      }
    }

    LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
      items(StudioDesignSystems.All, key = { "${activeCategory.name}_${it.id}" }) { sys ->
        val srcId = when (activeCategory) {
          StudioCategoryId.BACKGROUND -> draftConfig.background.sourceSystemId
          StudioCategoryId.CARD -> draftConfig.card.sourceSystemId
          StudioCategoryId.TYPOGRAPHY -> draftConfig.typography.sourceSystemId
          StudioCategoryId.BUTTON -> draftConfig.button.sourceSystemId
          StudioCategoryId.NAVIGATION -> draftConfig.navigation.sourceSystemId
          StudioCategoryId.CLOCK -> draftConfig.clock.sourceSystemId
          StudioCategoryId.WIDGET -> draftConfig.widget.sourceSystemId
          StudioCategoryId.EFFECTS -> draftConfig.effects.sourceSystemId
          StudioCategoryId.SHAPE -> draftConfig.shape.sourceSystemId
        }
        val selected = srcId == sys.id
        Surface(
          onClick = { onUpdateDraft(StudioDesignSystems.mixModule(draftConfig, activeCategory, sys)) },
          shape = RoundedCornerShape(14.dp),
          color = if (selected) MaterialTheme.colorScheme.primaryContainer else MaterialTheme.colorScheme.surfaceContainer,
          border = if (selected) androidx.compose.foundation.BorderStroke(1.5.dp, MaterialTheme.colorScheme.primary) else null,
        ) {
          Row(
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp),
          ) {
            Box(
              modifier = Modifier.size(14.dp).clip(CircleShape).background(sys.config.button.fillColorArgb.toStudioColor())
            )
            Text(sys.name, fontSize = 11.sp, fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium)
          }
        }
      }
    }

    // Fine-grained live component controls for the active module
    Surface(
      shape = RoundedCornerShape(20.dp),
      color = MaterialTheme.colorScheme.surfaceContainer,
      modifier = Modifier.fillMaxWidth(),
    ) {
      Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        when (activeCategory) {
          StudioCategoryId.BACKGROUND -> {
            Text("Background Opacity: ${(draftConfig.background.opacity * 100).toInt()}%", fontSize = 12.sp)
            Slider(
              value = draftConfig.background.opacity,
              onValueChange = { onUpdateDraft(draftConfig.copy(background = draftConfig.background.copy(opacity = it))) },
              valueRange = 0.65f..1.0f,
            )
            Text("Mode", fontSize = 12.sp, fontWeight = FontWeight.Medium)
            LazyRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
              items(StudioBgMode.entries, key = { it.name }) { mode ->
                FilterChip(
                  selected = draftConfig.background.mode == mode,
                  onClick = { onUpdateDraft(draftConfig.copy(background = draftConfig.background.copy(mode = mode))) },
                  label = { Text(mode.name.replace('_', ' '), fontSize = 10.sp) },
                )
              }
            }
          }
          StudioCategoryId.CARD -> {
            Text("Card Corner Radius: ${draftConfig.card.cornerRadiusDp.toInt()} dp", fontSize = 12.sp)
            Slider(
              value = draftConfig.card.cornerRadiusDp,
              onValueChange = { onUpdateDraft(draftConfig.copy(card = draftConfig.card.copy(cornerRadiusDp = it))) },
              valueRange = 0f..34f,
            )
            Text("Card Opacity: ${(draftConfig.card.opacity * 100).toInt()}%", fontSize = 12.sp)
            Slider(
              value = draftConfig.card.opacity,
              onValueChange = { onUpdateDraft(draftConfig.copy(card = draftConfig.card.copy(opacity = it))) },
              valueRange = 0.35f..1.0f,
            )
            Text("Border Width: ${draftConfig.card.borderWidthDp.toInt()} dp", fontSize = 12.sp)
            Slider(
              value = draftConfig.card.borderWidthDp,
              onValueChange = { onUpdateDraft(draftConfig.copy(card = draftConfig.card.copy(borderWidthDp = it))) },
              valueRange = 0f..3f,
            )
          }
          StudioCategoryId.TYPOGRAPHY -> {
            Text("Type Scale: ${"%.2f".format(draftConfig.typography.scale)}x", fontSize = 12.sp)
            Slider(
              value = draftConfig.typography.scale,
              onValueChange = { onUpdateDraft(draftConfig.copy(typography = draftConfig.typography.copy(scale = it))) },
              valueRange = 0.85f..1.25f,
            )
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
              Text("Uppercase Headings", fontSize = 13.sp)
              Switch(
                checked = draftConfig.typography.uppercaseHeadings,
                onCheckedChange = { onUpdateDraft(draftConfig.copy(typography = draftConfig.typography.copy(uppercaseHeadings = it))) },
              )
            }
          }
          StudioCategoryId.BUTTON -> {
            Text("Accent Color", fontSize = 12.sp, fontWeight = FontWeight.Medium)
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
              items(StudioAccentSwatches, key = { it }) { swatch ->
                Box(
                  modifier = Modifier
                    .size(30.dp)
                    .clip(CircleShape)
                    .background(swatch.toStudioColor())
                    .border(
                      width = if (draftConfig.button.fillColorArgb == swatch) 2.5.dp else 1.dp,
                      color = if (draftConfig.button.fillColorArgb == swatch) MaterialTheme.colorScheme.onSurface else Color.Gray.copy(alpha = 0.4f),
                      shape = CircleShape,
                    )
                    .clickable {
                      onUpdateDraft(
                        draftConfig.copy(
                          button = draftConfig.button.copy(fillColorArgb = swatch),
                          navigation = draftConfig.navigation.copy(activeColorArgb = swatch),
                          clock = draftConfig.clock.copy(accentColorArgb = swatch),
                        )
                      )
                    }
                )
              }
            }
            Text("Button Radius: ${draftConfig.button.cornerRadiusDp.coerceAtMost(32f).toInt()} dp", fontSize = 12.sp)
            Slider(
              value = draftConfig.button.cornerRadiusDp.coerceIn(0f, 32f),
              onValueChange = { onUpdateDraft(draftConfig.copy(button = draftConfig.button.copy(cornerRadiusDp = it))) },
              valueRange = 0f..32f,
            )
          }
          StudioCategoryId.NAVIGATION -> {
            Text("Navigation Opacity: ${(draftConfig.navigation.bgOpacity * 100).toInt()}%", fontSize = 12.sp)
            Slider(
              value = draftConfig.navigation.bgOpacity,
              onValueChange = { onUpdateDraft(draftConfig.copy(navigation = draftConfig.navigation.copy(bgOpacity = it))) },
              valueRange = 0.45f..1.0f,
            )
            LazyRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
              items(StudioNavLayout.entries, key = { it.name }) { layout ->
                FilterChip(
                  selected = draftConfig.navigation.layout == layout,
                  onClick = { onUpdateDraft(draftConfig.copy(navigation = draftConfig.navigation.copy(layout = layout))) },
                  label = { Text(layout.name.replace('_', ' '), fontSize = 10.sp) },
                )
              }
            }
          }
          StudioCategoryId.CLOCK -> {
            Text("Clock Size: ${draftConfig.clock.sizeSp.toInt()} sp", fontSize = 12.sp)
            Slider(
              value = draftConfig.clock.sizeSp,
              onValueChange = { onUpdateDraft(draftConfig.copy(clock = draftConfig.clock.copy(sizeSp = it))) },
              valueRange = 22f..46f,
            )
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
              Text("Show Date", fontSize = 13.sp)
              Switch(checked = draftConfig.clock.showDate, onCheckedChange = { onUpdateDraft(draftConfig.copy(clock = draftConfig.clock.copy(showDate = it))) })
            }
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
              Text("Show Seconds", fontSize = 13.sp)
              Switch(checked = draftConfig.clock.showSeconds, onCheckedChange = { onUpdateDraft(draftConfig.copy(clock = draftConfig.clock.copy(showSeconds = it))) })
            }
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
              Text("24-Hour Format", fontSize = 13.sp)
              Switch(checked = draftConfig.clock.use24Hour, onCheckedChange = { onUpdateDraft(draftConfig.copy(clock = draftConfig.clock.copy(use24Hour = it))) })
            }
          }
          StudioCategoryId.WIDGET -> {
            Text("Widget Radius: ${draftConfig.widget.radiusDp.toInt()} dp", fontSize = 12.sp)
            Slider(
              value = draftConfig.widget.radiusDp,
              onValueChange = { onUpdateDraft(draftConfig.copy(widget = draftConfig.widget.copy(radiusDp = it))) },
              valueRange = 0f..34f,
            )
            Text("Widget Surface Opacity: ${(draftConfig.widget.bgOpacity * 100).toInt()}%", fontSize = 12.sp)
            Slider(
              value = draftConfig.widget.bgOpacity,
              onValueChange = { onUpdateDraft(draftConfig.copy(widget = draftConfig.widget.copy(bgOpacity = it))) },
              valueRange = 0.35f..1.0f,
            )
          }
          StudioCategoryId.EFFECTS -> {
            Text("Transition Duration: ${draftConfig.effects.durationMs} ms", fontSize = 12.sp)
            Slider(
              value = draftConfig.effects.durationMs.toFloat(),
              onValueChange = { onUpdateDraft(draftConfig.copy(effects = draftConfig.effects.copy(durationMs = it.toInt()))) },
              valueRange = 0f..320f,
            )
            Text("Shadow Intensity: ${(draftConfig.effects.shadowIntensity * 100).toInt()}%", fontSize = 12.sp)
            Slider(
              value = draftConfig.effects.shadowIntensity,
              onValueChange = { onUpdateDraft(draftConfig.copy(effects = draftConfig.effects.copy(shadowIntensity = it))) },
              valueRange = 0f..0.8f,
            )
          }
          StudioCategoryId.SHAPE -> {
            Text("Global Card Radius: ${draftConfig.shape.cardRadiusDp.toInt()} dp", fontSize = 12.sp)
            Slider(
              value = draftConfig.shape.cardRadiusDp,
              onValueChange = { onUpdateDraft(draftConfig.copy(shape = draftConfig.shape.copy(cardRadiusDp = it))) },
              valueRange = 0f..34f,
            )
            Text("Outer Padding: ${draftConfig.shape.outerPaddingDp.toInt()} dp", fontSize = 12.sp)
            Slider(
              value = draftConfig.shape.outerPaddingDp,
              onValueChange = { onUpdateDraft(draftConfig.copy(shape = draftConfig.shape.copy(outerPaddingDp = it))) },
              valueRange = 10f..26f,
            )
            Text("Spacing Scale: ${"%.2f".format(draftConfig.shape.spacingScale)}x", fontSize = 12.sp)
            Slider(
              value = draftConfig.shape.spacingScale,
              onValueChange = { onUpdateDraft(draftConfig.copy(shape = draftConfig.shape.copy(spacingScale = it))) },
              valueRange = 0.8f..1.3f,
            )
          }
        }
      }
    }
  }
}

@Composable
fun StudioPresetsSection(
  draftConfig: ModularStudioConfig,
  presets: List<SavedStudioPreset>,
  canRestorePrevious: Boolean,
  onSavePreset: (String, String) -> Unit,
  onStagePreset: (SavedStudioPreset) -> Unit,
  onApplyPreset: (SavedStudioPreset) -> Unit,
  onDuplicatePreset: (String) -> Unit,
  onDeletePreset: (String) -> Unit,
  onRestorePrevious: () -> Unit,
) {
  var name by remember { mutableStateOf("") }
  var description by remember { mutableStateOf("") }

  Column(verticalArrangement = Arrangement.spacedBy(12.dp), modifier = Modifier.fillMaxWidth()) {
    Surface(
      shape = RoundedCornerShape(20.dp),
      color = MaterialTheme.colorScheme.surfaceContainer,
      modifier = Modifier.fillMaxWidth(),
    ) {
      Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Text("Save Current Design Preset", fontWeight = FontWeight.SemiBold)
        OutlinedTextField(
          value = name,
          onValueChange = { name = it },
          label = { Text("Preset Name") },
          singleLine = true,
          modifier = Modifier.fillMaxWidth(),
        )
        OutlinedTextField(
          value = description,
          onValueChange = { description = it },
          label = { Text("Notes (optional)") },
          singleLine = true,
          modifier = Modifier.fillMaxWidth(),
        )
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
          Button(
            onClick = {
              onSavePreset(name.ifBlank { "${StudioDesignSystems.findById(draftConfig.baseSystemId).name} Mix" }, description)
              name = ""
              description = ""
            },
            modifier = Modifier.weight(1f),
          ) {
            Icon(Icons.Rounded.BookmarkAdd, contentDescription = null, modifier = Modifier.size(16.dp))
            Spacer(Modifier.width(6.dp))
            Text("Save Preset")
          }
          if (canRestorePrevious) {
            OutlinedButton(onClick = onRestorePrevious) {
              Icon(Icons.Rounded.History, contentDescription = null, modifier = Modifier.size(16.dp))
              Spacer(Modifier.width(4.dp))
              Text("Restore Last")
            }
          }
        }
      }
    }

    if (presets.isEmpty()) {
      Text(
        "No saved personal presets yet. Customize any of the 20 designs and save your favorite combinations here.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
      )
    } else {
      presets.forEach { preset ->
        Surface(
          shape = RoundedCornerShape(18.dp),
          color = MaterialTheme.colorScheme.surfaceContainer,
          modifier = Modifier.fillMaxWidth(),
        ) {
          Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
              Column(modifier = Modifier.weight(1f)) {
                Text(preset.name, fontWeight = FontWeight.Bold)
                if (preset.description.isNotBlank()) {
                  Text(preset.description, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
              }
              Row {
                IconButton(onClick = { onDuplicatePreset(preset.id) }) {
                  Icon(Icons.Rounded.ContentCopy, contentDescription = "Duplicate preset", modifier = Modifier.size(18.dp))
                }
                IconButton(onClick = { onDeletePreset(preset.id) }) {
                  Icon(Icons.Rounded.DeleteOutline, contentDescription = "Delete preset", modifier = Modifier.size(18.dp))
                }
              }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
              OutlinedButton(onClick = { onStagePreset(preset) }, modifier = Modifier.weight(1f)) {
                Text("Edit")
              }
              Button(onClick = { onApplyPreset(preset) }, modifier = Modifier.weight(1f)) {
                Text("Apply")
              }
            }
          }
        }
      }
    }
  }
}
