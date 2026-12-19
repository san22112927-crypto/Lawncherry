package com.example

import com.example.gesture.UnistrokeRecognizer
import com.example.security.PinHasher
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/** Needs both packages: UI2's UnistrokeRecognizer API and the shared PinHasher. */
class PinHasherDelegationTest {
  @Test fun unistrokeDelegatesToPinHasherSoBothApisAgree() {
    val viaRecognizer = UnistrokeRecognizer.hashPinSecure("7777")
    assertTrue(PinHasher.verify("7777", viaRecognizer))
    assertTrue(UnistrokeRecognizer.verifyPin("7777", PinHasher.hash("7777")))
    assertFalse(UnistrokeRecognizer.verifyPin("7778", PinHasher.hash("7777")))
  }
}
