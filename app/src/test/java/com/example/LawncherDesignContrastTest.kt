package com.example

import com.example.ui.theme.LcPalette
import kotlin.math.pow
import org.junit.Assert.assertTrue
import org.junit.Test

/** Pure JVM test (no Robolectric): checks WCAG AA contrast for key palette pairs. */
class LawncherDesignContrastTest {
  private fun lin(v: Int): Double {
    val s = v / 255.0
    return if (s <= 0.03928) s / 12.92 else ((s + 0.055) / 1.055).pow(2.4)
  }

  private fun lum(argb: Long): Double {
    val r = ((argb shr 16) and 0xFF).toInt()
    val g = ((argb shr 8) and 0xFF).toInt()
    val b = (argb and 0xFF).toInt()
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  }

  private fun ratio(a: Long, b: Long): Double {
    val la = lum(a)
    val lb = lum(b)
    return (maxOf(la, lb) + 0.05) / (minOf(la, lb) + 0.05)
  }

  private fun assertAA(fg: Long, bg: Long, label: String, min: Double = 4.5) {
    val r = ratio(fg, bg)
    assertTrue("$label contrast $r < $min", r >= min)
  }

  @Test fun inkOnAccentTones() {
    assertAA(LcPalette.InkOnAccent, LcPalette.Lime, "ink/lime")
    assertAA(LcPalette.InkOnAccent, LcPalette.Yellow, "ink/yellow")
    assertAA(LcPalette.InkOnAccent, LcPalette.Coral, "ink/coral")
    assertAA(LcPalette.InkOnAccent, LcPalette.Mint, "ink/mint")
  }

  @Test fun darkSurfaces() {
    assertAA(LcPalette.InkOnDark, LcPalette.CharcoalBg, "ink/bg")
    assertAA(LcPalette.InkOnDark, LcPalette.CharcoalCard, "ink/card")
    assertAA(LcPalette.InkOnDark, LcPalette.CharcoalCardHigh, "ink/cardHigh")
    assertAA(LcPalette.MutedOnDark, LcPalette.CharcoalCard, "muted/card")
    assertAA(LcPalette.Lime, LcPalette.CharcoalCard, "lime/card", 3.0)
  }

  @Test fun lightSurfaces() {
    assertAA(LcPalette.InkOnLight, LcPalette.PaperBg, "ink/paper")
    assertAA(LcPalette.MutedOnLight, LcPalette.PaperCard, "muted/card")
    assertAA(LcPalette.LimeOnLight, LcPalette.PaperCard, "limeOnLight/card")
  }
}
