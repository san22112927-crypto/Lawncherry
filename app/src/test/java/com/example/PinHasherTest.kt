package com.example

import com.example.gesture.UnistrokeRecognizer
import com.example.security.PinHasher
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class PinHasherTest {
  @Test fun roundTrip() {
    val h = PinHasher.hash("4829")
    assertTrue(PinHasher.verify("4829", h))
    assertFalse(PinHasher.verify("4828", h))
  }

  @Test fun saltsDiffer() {
    assertNotEquals(PinHasher.hash("4829"), PinHasher.hash("4829"))
  }

  @Test fun newHashesUseV2FormatWithFourParts() {
    val h = PinHasher.hash("1234")
    assertTrue(h.startsWith("v2$"))
    assertEquals(4, h.split('$').size)
  }

  @Test fun legacyHashesStillVerifyAndNeedUpgrade() {
    val legacy = UnistrokeRecognizer.hashPin("4829")
    assertTrue(PinHasher.verify("4829", legacy))
    assertFalse(PinHasher.verify("0000", legacy))
    assertTrue(PinHasher.needsUpgrade(legacy))
    assertFalse(PinHasher.needsUpgrade(PinHasher.hash("4829")))
  }

  @Test fun malformedStoredValuesAreRejected() {
    assertFalse(PinHasher.verify("4829", "v2\$abc\$zz\$zz"))
    assertFalse(PinHasher.verify("4829", "v2\$1\$00\$00"))
    assertFalse(PinHasher.verify("4829", "v2\$garbage"))
    assertFalse(PinHasher.verify("4829", ""))
  }
}
