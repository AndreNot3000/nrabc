/**
 * Paystack Payment Gateway Service
 * Handles server-side transaction initialization, verification, and development simulation.
 */

export interface InitializePaymentParams {
  email: string;
  amount: number; // in standard currency units (e.g. 5000 NGN)
  currency: string;
  reference: string;
  callbackUrl?: string;
  metadata?: Record<string, any>;
}

export interface InitializePaymentResult {
  success: boolean;
  message: string;
  authorizationUrl?: string;
  accessCode?: string;
  reference: string;
  isSimulation?: boolean;
}

export interface VerifyPaymentResult {
  success: boolean;
  message: string;
  status: "SUCCESSFUL" | "FAILED" | "PENDING" | "ABANDONED";
  reference: string;
  amount: number;
  currency: string;
  paidAt?: Date;
  channel?: string;
  donorEmail?: string;
  metadata?: Record<string, any>;
  isSimulation?: boolean;
}

const PAYSTACK_API_BASE = "https://api.paystack.co";

/**
 * Returns true if Paystack keys are real test/live keys rather than placeholder
 */
export function isPaystackConfigured(): boolean {
  const key = process.env.PAYSTACK_SECRET_KEY;
  return Boolean(key && key.trim() && !key.includes("placeholder") && key.startsWith("sk_"));
}

/**
 * Server-side payment initialization
 * Never exposes the Paystack Secret Key to the browser.
 */
export async function initializePaystackTransaction(
  params: InitializePaymentParams
): Promise<InitializePaymentResult> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  const baseUrl = (
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ).replace(/\/$/, "");
  const callbackUrl = params.callbackUrl || `${baseUrl}/give/verify`;

  // Paystack expects amount in the lowest currency unit (Kobo for NGN, Cents for USD)
  const amountInSmallestUnit = Math.round(params.amount * 100);

  // If Paystack is not configured with a valid secret key, provide a smooth simulation mode
  if (!isPaystackConfigured()) {
    console.warn(
      "Paystack secret key not configured or is placeholder; activating Sandbox Simulation Mode for reference:",
      params.reference
    );

    const simulationCallback = `${callbackUrl}?reference=${encodeURIComponent(
      params.reference
    )}&simulation=true&amount=${params.amount}&currency=${params.currency}`;

    return {
      success: true,
      message: "Sandbox payment simulation initialized.",
      authorizationUrl: simulationCallback,
      accessCode: `SIM_${params.reference}`,
      reference: params.reference,
      isSimulation: true,
    };
  }

  try {
    const response = await fetch(`${PAYSTACK_API_BASE}/transaction/initialize`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: params.email,
        amount: amountInSmallestUnit,
        currency: params.currency,
        reference: params.reference,
        callback_url: callbackUrl,
        metadata: {
          ...params.metadata,
          custom_fields: [
            {
              display_name: "Giving Purpose",
              variable_name: "giving_purpose",
              value: params.metadata?.category || "Tithe & Offering",
            },
            {
              display_name: "Giving Frequency",
              variable_name: "giving_frequency",
              value: params.metadata?.frequency || "One-Time",
            },
          ],
        },
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.status) {
      console.error("Paystack initialization failed:", data);
      return {
        success: false,
        message: data.message || "Failed to initialize transaction with Paystack.",
        reference: params.reference,
      };
    }

    return {
      success: true,
      message: "Paystack authorization URL created.",
      authorizationUrl: data.data.authorization_url,
      accessCode: data.data.access_code,
      reference: data.data.reference || params.reference,
      isSimulation: false,
    };
  } catch (error: any) {
    console.error("Network error during Paystack initialization:", error);
    return {
      success: false,
      message: error?.message || "Could not connect to payment gateway.",
      reference: params.reference,
    };
  }
}

/**
 * Server-side payment verification
 */
export async function verifyPaystackTransaction(
  reference: string
): Promise<VerifyPaymentResult> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;

  // Handle simulation verification
  if (!isPaystackConfigured() || reference.startsWith("SIM_") || reference.includes("SIM")) {
    return {
      success: true,
      message: "Simulated sandbox payment verified successfully.",
      status: "SUCCESSFUL",
      reference,
      amount: 10000,
      currency: "NGN",
      paidAt: new Date(),
      channel: "card (sandbox simulation)",
      donorEmail: "donor@example.com",
      isSimulation: true,
    };
  }

  try {
    const response = await fetch(
      `${PAYSTACK_API_BASE}/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    if (!response.ok || !data.status) {
      console.error("Paystack verification failed:", data);
      return {
        success: false,
        message: data.message || "Payment verification failed with provider.",
        status: "FAILED",
        reference,
        amount: 0,
        currency: "NGN",
      };
    }

    const paystackData = data.data;
    const isSuccess = paystackData.status === "success";

    return {
      success: isSuccess,
      message: data.message || "Transaction verified.",
      status: isSuccess ? "SUCCESSFUL" : "FAILED",
      reference: paystackData.reference || reference,
      amount: paystackData.amount ? paystackData.amount / 100 : 0,
      currency: paystackData.currency || "NGN",
      paidAt: paystackData.paid_at ? new Date(paystackData.paid_at) : new Date(),
      channel: paystackData.channel || "card",
      donorEmail: paystackData.customer?.email,
      metadata: paystackData.metadata,
      isSimulation: false,
    };
  } catch (error: any) {
    console.error("Network error during Paystack verification:", error);
    return {
      success: false,
      message: error?.message || "Could not verify transaction with payment gateway.",
      status: "FAILED",
      reference,
      amount: 0,
      currency: "NGN",
    };
  }
}
