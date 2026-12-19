package com.example.security

import java.security.MessageDigest
import java.security.SecureRandom
import javax.crypto.SecretKeyFactory
import javax.crypto.spec.PBEKeySpec

/**
 * Single source of truth for hashing the secret-gesture recovery PIN.
 *
 * Stored formats:
 *  - v2 (current):  `v2$<iterations>$<saltHex>$<hashHex>` — random 16-byte salt, PBKDF2WithHmacSHA1
 *    (available on every API level >= 24, the app's minSdk).
 *  - legacy (v1):   64-char hex SHA-256 of `rapids_recovery_v1::<pin>` written by earlier builds.
 *    Still verifies so existing users are never locked out; [needsUpgrade] tells callers to re-store it.
 *
 * `UnistrokeRecognizer.hashPinSecure` / `verifyPin` delegate here, so UI1 and UI2 code paths share
 * exactly one implementation and one on-disk format.
 */
object PinHasher {
  private const val PREFIX = "v2"
  private const val SEP = "$"
  private const val ITERATIONS = 60_000
  private const val SALT_BYTES = 16
  private const val KEY_BITS = 256
  private const val MIN_ITERATIONS = 1_000
  private const val MAX_ITERATIONS = 1_000_000

  private fun derive(pin: String, salt: ByteArray, iterations: Int): ByteArray {
    val spec = PBEKeySpec(pin.toCharArray(), salt, iterations, KEY_BITS)
    try {
      return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA1").generateSecret(spec).encoded
    } finally {
      spec.clearPassword()
    }
  }

  /** Hash a new PIN. CPU-heavy (tens of ms): call from a background dispatcher. */
  fun hash(pin: String): String {
    val salt = ByteArray(SALT_BYTES).also { SecureRandom().nextBytes(it) }
    val dk = derive(pin, salt, ITERATIONS)
    return listOf(PREFIX, ITERATIONS.toString(), salt.toHex(), dk.toHex()).joinToString(SEP)
  }

  fun verify(pin: String, stored: String): Boolean {
    if (stored.startsWith(PREFIX + SEP)) {
      val parts = stored.split(SEP)
      if (parts.size != 4) return false
      val iterations = parts[1].toIntOrNull() ?: return false
      if (iterations < MIN_ITERATIONS || iterations > MAX_ITERATIONS) return false
      val salt = parts[2].fromHexOrNull() ?: return false
      val expected = parts[3].fromHexOrNull() ?: return false
      val actual =
        try {
          derive(pin, salt, iterations)
        } catch (_: Exception) {
          return false
        }
      return MessageDigest.isEqual(actual, expected)
    }
    return MessageDigest.isEqual(legacyHash(pin).toByteArray(), stored.toByteArray())
  }

  fun needsUpgrade(stored: String): Boolean = !stored.startsWith(PREFIX + SEP)

  /** Mirrors the original `UnistrokeRecognizer.hashPin` so legacy values verify. Never use for new data. */
  internal fun legacyHash(pin: String): String {
    val digest = MessageDigest.getInstance("SHA-256").digest("rapids_recovery_v1::$pin".toByteArray())
    return digest.joinToString("") { "%02x".format(it) }
  }

  private fun ByteArray.toHex(): String = joinToString("") { "%02x".format(it) }

  private fun String.fromHexOrNull(): ByteArray? {
    if (isEmpty() || length % 2 != 0) return null
    return try {
      ByteArray(length / 2) { i -> substring(i * 2, i * 2 + 2).toInt(16).toByte() }
    } catch (_: NumberFormatException) {
      null
    }
  }
}
