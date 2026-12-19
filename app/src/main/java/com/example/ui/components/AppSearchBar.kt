package com.example.ui.components

import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.input.ImeAction
import com.example.ui.theme.LcShapes
import java.util.Locale

/**
 * Case-insensitive search ranking: prefix match, then word-start match, then substring.
 * Stable within a rank (keeps the original order). Blank query returns [items] unchanged.
 */
fun <T> filterByQuery(items: List<T>, query: String, label: (T) -> String): List<T> {
  val q = query.trim().lowercase(Locale.ROOT)
  if (q.isEmpty()) return items
  val prefix = ArrayList<T>()
  val wordStart = ArrayList<T>()
  val contains = ArrayList<T>()
  for (item in items) {
    val l = label(item).lowercase(Locale.ROOT)
    when {
      l.startsWith(q) -> prefix.add(item)
      l.split(' ', '-', '_', '.').any { it.startsWith(q) } -> wordStart.add(item)
      l.contains(q) -> contains.add(item)
    }
  }
  return prefix + wordStart + contains
}

/** Pill-shaped search field in the LAWNCHER design system. */
@Composable
fun LcSearchField(
  value: String,
  onValueChange: (String) -> Unit,
  modifier: Modifier = Modifier,
  placeholder: String = "Search apps",
  onSearch: () -> Unit = {},
) {
  OutlinedTextField(
    value = value,
    onValueChange = onValueChange,
    modifier = modifier.fillMaxWidth().testTag("app_search_field"),
    singleLine = true,
    shape = LcShapes.Pill,
    placeholder = { Text(placeholder) },
    leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null) },
    trailingIcon = {
      if (value.isNotEmpty()) {
        IconButton(onClick = { onValueChange("") }) {
          Icon(Icons.Rounded.Close, contentDescription = "Clear search")
        }
      }
    },
    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
    keyboardActions = KeyboardActions(onSearch = { onSearch() }),
  )
}
