import crypto from "crypto";

const PASS_SECRET =
  process.env.EVENT_PASS_SECRET ||
  process.env.SESSION_SECRET ||
  "nrabc-sanctuary-qr-pass-hmac-secret-key-2026";

export interface PassPayload {
  registrationId: string;
  eventId: string;
  eventSlug: string;
  attendeeName: string;
  attendeeEmail: string;
  tier: string;
  ticketReference: string;
  issuedAt: number;
}

/**
 * Creates a base64url-encoded, HMAC-SHA256 signed tamper-proof token
 * formatted as: <payloadBase64url>.<signatureBase64url>
 */
export function generateSignedPassToken(payload: PassPayload): string {
  const json = JSON.stringify(payload);
  const payloadB64 = Buffer.from(json, "utf-8").toString("base64url");
  const signature = crypto
    .createHmac("sha256", PASS_SECRET)
    .update(payloadB64)
    .digest("base64url");

  return `${payloadB64}.${signature}`;
}

/**
 * Verifies and decodes a signed pass token.
 * Returns null if token has been tampered with.
 */
export function verifySignedPassToken(token: string): PassPayload | null {
  try {
    if (!token || !token.includes(".")) {
      return null;
    }

    const [payloadB64, signature] = token.split(".");
    if (!payloadB64 || !signature) {
      return null;
    }

    const expectedSignature = crypto
      .createHmac("sha256", PASS_SECRET)
      .update(payloadB64)
      .digest("base64url");

    // Timing safe comparison to protect against side-channel timing attacks
    const sigBuf = Buffer.from(signature);
    const expBuf = Buffer.from(expectedSignature);

    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }

    const json = Buffer.from(payloadB64, "base64url").toString("utf-8");
    return JSON.parse(json) as PassPayload;
  } catch (err) {
    return null;
  }
}
