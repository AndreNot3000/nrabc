import crypto from "crypto";

/**
 * Enterprise-grade password hashing using Node.js native crypto.pbkdf2
 * Format: iterations:saltHex:hashHex
 */
const ITERATIONS = 100000;
const KEY_LEN = 64;
const DIGEST = "sha512";

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, ITERATIONS, KEY_LEN, DIGEST)
    .toString("hex");

  return `${ITERATIONS}:${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.includes(":")) return false;

  const parts = storedHash.split(":");
  if (parts.length !== 3) return false;

  const iterations = parseInt(parts[0], 10);
  const salt = parts[1];
  const originalHash = parts[2];

  try {
    const testHash = crypto
      .pbkdf2Sync(password, salt, iterations, KEY_LEN, DIGEST)
      .toString("hex");

    const originalBuffer = Buffer.from(originalHash, "hex");
    const testBuffer = Buffer.from(testHash, "hex");

    if (originalBuffer.length !== testBuffer.length) {
      return false;
    }

    return crypto.timingSafeEqual(originalBuffer, testBuffer);
  } catch (err) {
    console.error("Password verification error:", err);
    return false;
  }
}
