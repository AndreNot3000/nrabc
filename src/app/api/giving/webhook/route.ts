import { NextRequest } from "next/server";
import {
  verifyPaystackSignature,
  processPaystackWebhookEvent,
} from "@/modules/giving/services/webhook.service";

export const dynamic = "force-dynamic";

/**
 * Health check endpoint for Paystack webhook configuration
 */
export async function GET() {
  return new Response(
    JSON.stringify({
      status: "active",
      endpoint: "/api/giving/webhook",
      service: "Paystack Giving Webhook Listener",
      security: "HMAC-SHA512 Signature Verification Enabled",
      timestamp: new Date().toISOString(),
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}

/**
 * Paystack Webhook Listener
 * Receives charge.success, subscription.create, and other financial events
 */
export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-paystack-signature");
    const ipAddress =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // 1. Verify HMAC-SHA512 Signature
    const isValidSignature = verifyPaystackSignature(rawBody, signature);

    if (!isValidSignature) {
      console.warn(
        `[Webhook Security Alert] Unauthorized webhook attempt from IP ${ipAddress}. Invalid or missing signature.`
      );
      return new Response(
        JSON.stringify({
          status: "error",
          message: "Unauthorized: Invalid webhook signature",
        }),
        {
          status: 401,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // 2. Parse JSON body
    let payload: any;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return new Response(
        JSON.stringify({ status: "error", message: "Invalid JSON payload" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // 3. Process Event with Idempotency & Financial Audit Ledger
    const result = await processPaystackWebhookEvent(payload, ipAddress);

    // Paystack expects a 200 OK response to acknowledge delivery
    return new Response(
      JSON.stringify({
        status: "success",
        message: result.message,
        isDuplicate: result.isDuplicate || false,
        receiptNumber: result.receiptNumber,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Unhandled error in Paystack webhook handler:", error);
    // Still return 200 or 500 depending on nature of error
    return new Response(
      JSON.stringify({
        status: "error",
        message: "Internal server processing error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
