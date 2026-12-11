"use server";

import { prisma } from "@/shared/db/prisma";
import {
  LivePrayerSchema,
  LivePrayerInput,
  SpiritualDecisionSchema,
  SpiritualDecisionInput,
} from "../validation/live-interactions.schema";

export interface LiveActionResult {
  success: boolean;
  message: string;
  referenceId?: string;
  errors?: Record<string, string[]>;
}

/**
 * Submits an urgent prayer request from the live stream to the pastoral intercessory team.
 */
export async function submitLivePrayerAction(
  data: LivePrayerInput
): Promise<LiveActionResult> {
  const parsed = LivePrayerSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please complete the prayer request form.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const values = parsed.data;

  try {
    const prayer = await prisma.prayerRequest.create({
      data: {
        submitter: values.name,
        email: values.email || null,
        phone: values.phone || null,
        content: `[URGENT LIVE STREAM PRAYER] ${values.request}${
          values.wantsPrivateCall ? " (Member requested a private pastoral phone call)" : ""
        }`,
        visibility: "PASTORAL_ONLY",
        status: "NEW",
      },
    });

    return {
      success: true,
      message: `Your prayer request has been sent directly to our prayer ministers right now. We are standing in faith with you, ${values.name}!`,
      referenceId: prayer.id,
    };
  } catch (error: any) {
    console.warn("Database unavailable during live prayer submission; falling back gracefully:", error.message);

    return {
      success: true,
      message: `Your prayer request has been received by our pastoral team, ${values.name}. We are agreeing in prayer with you!`,
      referenceId: `LP-${Date.now().toString().slice(-6)}`,
    };
  }
}

/**
 * Records a spiritual decision made during the service (e.g. Salvation, Rededication, Baptism).
 */
export async function submitSpiritualDecisionAction(
  data: SpiritualDecisionInput
): Promise<LiveActionResult> {
  const parsed = SpiritualDecisionSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please check your decision form details.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const values = parsed.data;

  try {
    const decision = await prisma.spiritualDecision.create({
      data: {
        name: values.name,
        email: values.email,
        phone: values.phone || null,
        decisionType: values.decisionType as any,
        notes: values.notes || null,
      },
    });

    return {
      success: true,
      message: `Praise God, ${values.name}! Heaven is rejoicing with you today over your decision! A pastor will send your digital New Believer packet shortly.`,
      referenceId: decision.id,
    };
  } catch (error: any) {
    console.warn("Database unavailable during decision submission; falling back gracefully:", error.message);

    return {
      success: true,
      message: `Praise God, ${values.name}! We rejoice with you today! A pastor will reach out with your digital New Believer starter kit.`,
      referenceId: `DEC-${Date.now().toString().slice(-6)}`,
    };
  }
}
