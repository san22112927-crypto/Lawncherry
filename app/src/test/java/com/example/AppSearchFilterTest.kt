package com.example

import com.example.ui.components.filterByQuery
import org.junit.Assert.assertEquals
import org.junit.Test

class AppSearchFilterTest {
  private val apps = listOf("Camera", "Google Maps", "Maps Lite", "Calculator", "Dark-Mode Clock", "Chrome")

  @Test fun blankReturnsAll() = assertEquals(apps, filterByQuery(apps, "  ") { it })

  @Test fun prefixBeforeWordStartBeforeContains() {
    assertEquals(listOf("Maps Lite", "Google Maps"), filterByQuery(apps, "maps") { it })
    assertEquals(listOf("Calculator", "Camera", "Chrome").sorted(), filterByQuery(apps, "c") { it }.take(3).sorted())
  }

  @Test fun caseInsensitiveAndHyphenWords() {
    assertEquals(listOf("Dark-Mode Clock"), filterByQuery(apps, "MODE") { it })
  }

  @Test fun noMatchIsEmpty() = assertEquals(emptyList<String>(), filterByQuery(apps, "zzz") { it })
}
