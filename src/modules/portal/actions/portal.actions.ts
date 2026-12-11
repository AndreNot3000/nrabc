"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/modules/auth/services/session.service";
import {
  submitMemberPrayerRequest,
  markPrayerAsPraiseReport,
  updateVolunteerScheduleStatus,
} from "../services/portal.service";
import {
  submitPrayerRequestSchema,
  praiseReportSchema,
  volunteerConfirmationSchema,
} from "../validation/portal.schema";

export interface ActionResult<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

/**
 * Server Action: Submit a confidential or pastoral prayer request
 */
export async function submitMemberPrayerAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const validated = submitPrayerRequestSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please check your prayer request details.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const prayer = await submitMemberPrayerRequest(userId, validated.data);
    revalidatePath("/portal");

    return {
      success: true,
      message: "Your prayer request has been submitted to the pastoral intercessory team.",
      data: prayer,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to submit prayer request.",
    };
  }
}

/**
 * Server Action: Submit answered praise report
 */
export async function sharePraiseReportAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const validated = praiseReportSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please provide a valid praise report note.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const updated = await markPrayerAsPraiseReport(userId, validated.data);
    revalidatePath("/portal");

    return {
      success: true,
      message: "Hallelujah! Your praise report has been recorded.",
      data: updated,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to submit praise report.",
    };
  }
}

/**
 * Server Action: Respond to volunteer ministry duty roster
 */
export async function respondToVolunteerRosterAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const validated = volunteerConfirmationSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Invalid schedule confirmation request.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const updated = await updateVolunteerScheduleStatus(
      userId,
      validated.data.scheduleId,
      validated.data.status
    );
    revalidatePath("/portal");

    const msg =
      validated.data.status === "CONFIRMED"
        ? "Your ministry duty has been confirmed. See you at call time!"
        : "Substitute coverage request logged with your team leader.";

    return {
      success: true,
      message: msg,
      data: updated,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to update volunteer schedule.",
    };
  }
}
