"use server";

import { prisma } from "@/shared/db/prisma";
import { givingFormSchema, GivingFormValues } from "../validation/giving.schema";
import { SUPPORTED_CURRENCIES } from "../constants/giving.constants";
import {
  initializePaystackTransaction,
  verifyPaystackTransaction,
} from "../services/paystack.service";

// In-memory fallback ledger for unseeded / offline DB development
interface FallbackTransaction {
  id: string;
  amount: number;
  currency: string;
  category: string;
  frequency: string;
  donorName?: string;
  donorEmail: string;
  donorPhone?: string;
  isAnonymous: boolean;
  notes?: string;
  providerRef: string;
  status: "PENDING" | "SUCCESSFUL" | "FAILED" | "ABANDONED";
  receiptNumber?: string;
  createdAt: Date;
  verifiedAt?: Date;
}

const FALLBACK_TRANSACTIONS = new Map<string, FallbackTransaction>();

export interface GivingActionResult {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  transactionRef?: string;
  authorizationUrl?: string;
  accessCode?: string;
  isSimulation?: boolean;
  summary?: {
    amount: number;
    currency: string;
    category: string;
    donorEmail: string;
    donorName?: string;
    frequency: string;
    isAnonymous: boolean;
  };
}

export interface VerificationActionResult {
  success: boolean;
  message: string;
  status: "SUCCESSFUL" | "FAILED" | "PENDING" | "ABANDONED";
  reference: string;
  receiptNumber?: string;
  amount: number;
  currency: string;
  category?: string;
  donorEmail?: string;
  donorName?: string;
  paidAt?: Date;
  isSimulation?: boolean;
  error?: string;
}

/**
 * Initiates giving intent: validates form, logs pending transaction, and initializes Paystack
 */
export async function submitGivingIntentAction(
  values: unknown
): Promise<GivingActionResult> {
  const parsed = givingFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the errors in the form before proceeding.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const data: GivingFormValues = parsed.data;

  // Validate currency minimums
  const currencyConfig = SUPPORTED_CURRENCIES[data.currency] || SUPPORTED_CURRENCIES.NGN;
  if (data.amount < currencyConfig.minAmount) {
    return {
      success: false,
      message: `Minimum donation for ${data.currency} is ${currencyConfig.symbol}${currencyConfig.minAmount.toLocaleString()}.`,
      errors: {
        amount: [
          `Minimum amount is ${currencyConfig.symbol}${currencyConfig.minAmount}`,
        ],
      },
    };
  }

  const generatedRef = `NRABC-${data.category}-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

  // 1. Record preliminary transaction in DB or fallback
  try {
    await prisma.givingTransaction.create({
      data: {
        amount: data.amount,
        currency: data.currency,
        category: data.category as any,
        frequency: data.frequency as any,
        donorName: data.isAnonymous ? "Anonymous Giver" : data.donorName,
        donorEmail: data.donorEmail,
        donorPhone: data.donorPhone || null,
        isAnonymous: data.isAnonymous,
        notes: data.notes || null,
        providerRef: generatedRef,
        paymentProvider: "PAYSTACK",
        status: "PENDING",
      },
    });
  } catch (error) {
    console.warn("Database unavailable; logging in fallback memory ledger:", generatedRef);
    FALLBACK_TRANSACTIONS.set(generatedRef, {
      id: `fallback-${Date.now()}`,
      amount: data.amount,
      currency: data.currency,
      category: data.category,
      frequency: data.frequency,
      donorName: data.isAnonymous ? "Anonymous Giver" : data.donorName,
      donorEmail: data.donorEmail,
      donorPhone: data.donorPhone,
      isAnonymous: data.isAnonymous,
      notes: data.notes,
      providerRef: generatedRef,
      status: "PENDING",
      createdAt: new Date(),
    });
  }

  // 2. Initialize with Paystack Gateway
  const paystackResult = await initializePaystackTransaction({
    email: data.donorEmail,
    amount: data.amount,
    currency: data.currency,
    reference: generatedRef,
    metadata: {
      donorName: data.isAnonymous ? "Anonymous Giver" : data.donorName,
      category: data.category,
      frequency: data.frequency,
      isAnonymous: data.isAnonymous,
      notes: data.notes,
    },
  });

  if (!paystackResult.success) {
    return {
      success: false,
      message: paystackResult.message,
      transactionRef: generatedRef,
    };
  }

  return {
    success: true,
    message: paystackResult.message,
    transactionRef: generatedRef,
    authorizationUrl: paystackResult.authorizationUrl,
    accessCode: paystackResult.accessCode,
    isSimulation: paystackResult.isSimulation,
    summary: {
      amount: data.amount,
      currency: data.currency,
      category: data.category,
      donorEmail: data.donorEmail,
      donorName: data.isAnonymous ? "Anonymous Giver" : data.donorName,
      frequency: data.frequency,
      isAnonymous: data.isAnonymous,
    },
  };
}

/**
 * Verifies transaction with Paystack and seals the transaction with receipt number
 */
export async function verifyGivingPaymentAction(
  reference: string
): Promise<VerificationActionResult> {
  if (!reference || !reference.trim()) {
    return {
      success: false,
      message: "No transaction reference provided.",
      status: "FAILED",
      reference: "",
      amount: 0,
      currency: "NGN",
    };
  }

  const cleanRef = reference.trim();

  // 1. Verify with Paystack service
  const paystackVerify = await verifyPaystackTransaction(cleanRef);

  if (!paystackVerify.success || paystackVerify.status !== "SUCCESSFUL") {
    // Update DB status to FAILED if possible
    try {
      await prisma.givingTransaction.update({
        where: { providerRef: cleanRef },
        data: { status: "FAILED" },
      });
    } catch {
      const fallback = FALLBACK_TRANSACTIONS.get(cleanRef);
      if (fallback) fallback.status = "FAILED";
    }

    return {
      success: false,
      message: paystackVerify.message || "Payment verification was unsuccessful.",
      status: "FAILED",
      reference: cleanRef,
      amount: paystackVerify.amount,
      currency: paystackVerify.currency,
    };
  }

  // 2. Generate immutable receipt number
  const receiptNumber = `REC-${new Date().getFullYear()}-${Math.floor(
    100000 + Math.random() * 900000
  )}`;

  let transactionDetails: any = null;

  // 3. Mark transaction as SUCCESSFUL in DB
  try {
    const updated = await prisma.givingTransaction.update({
      where: { providerRef: cleanRef },
      data: {
        status: "SUCCESSFUL",
        receiptNumber,
        verifiedAt: paystackVerify.paidAt || new Date(),
      },
    });
    transactionDetails = updated;
  } catch (error) {
    console.warn("Database offline; recording verified receipt in fallback ledger:", cleanRef);
    const fallback = FALLBACK_TRANSACTIONS.get(cleanRef);
    if (fallback) {
      fallback.status = "SUCCESSFUL";
      fallback.receiptNumber = receiptNumber;
      fallback.verifiedAt = paystackVerify.paidAt || new Date();
      transactionDetails = fallback;
    }
  }

  const finalAmount = transactionDetails?.amount
    ? Number(transactionDetails.amount)
    : paystackVerify.amount;
  const finalCurrency = transactionDetails?.currency || paystackVerify.currency;
  const finalCategory = transactionDetails?.category || paystackVerify.metadata?.category || "TITHE";
  const finalDonorEmail = transactionDetails?.donorEmail || paystackVerify.donorEmail;
  const finalDonorName = transactionDetails?.donorName || paystackVerify.metadata?.donorName;

  return {
    success: true,
    message: "Thank you! Your donation was successfully verified.",
    status: "SUCCESSFUL",
    reference: cleanRef,
    receiptNumber,
    amount: finalAmount,
    currency: finalCurrency,
    category: finalCategory,
    donorEmail: finalDonorEmail,
    donorName: finalDonorName,
    paidAt: paystackVerify.paidAt || new Date(),
    isSimulation: paystackVerify.isSimulation,
  };
}
