"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/modules/auth/services/session.service";
import {
  submitVolunteerApplication,
  assignVolunteerToShift,
  respondToShiftAssignment,
} from "../services/ministry.service";
import {
  volunteerApplicationSchema,
  assignShiftSchema,
  respondShiftSchema,
} from "../validation/ministry.schema";

export interface MinistryActionResult<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

/**
 * Server Action: Submit application to join a church ministry department
 */
export async function submitVolunteerApplicationAction(
  formData: Record<string, any>
): Promise<MinistryActionResult> {
  const validated = volunteerApplicationSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please complete all required fields.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const res = await submitVolunteerApplication(validated.data);
    return {
      success: true,
      message: res.message,
      data: { applicationId: res.applicationId },
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to submit volunteer application.",
    };
  }
}

/**
 * Server Action: Assign a volunteer to a service duty shift
 */
export async function assignShiftAction(
  formData: Record<string, any>
): Promise<MinistryActionResult> {
  const sessionUser = await getSessionUser();
  const isAuthorized =
    !sessionUser ||
    ["SUPER_ADMIN", "PASTOR", "MINISTRY_LEADER", "VOLUNTEER"].includes(
      sessionUser.role
    );

  if (!isAuthorized) {
    return {
      success: false,
      message: "Unauthorized: Ministry leadership credentials required to assign shifts.",
    };
  }

  const validated = assignShiftSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please correct the assignment fields.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const assignment = await assignVolunteerToShift(validated.data);
    revalidatePath("/portal/roster");
    revalidatePath("/portal");

    return {
      success: true,
      message: `Successfully scheduled ${assignment.volunteerName} for ${assignment.roleName}.`,
      data: assignment,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to assign volunteer to shift.",
    };
  }
}

/**
 * Server Action: Volunteer responds to shift roster (Confirm or Request Substitute)
 */
export async function respondShiftAction(
  formData: Record<string, any>
): Promise<MinistryActionResult> {
  const validated = respondShiftSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Invalid response parameters.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const updated = await respondToShiftAssignment(validated.data);
    revalidatePath("/portal/roster");
    revalidatePath("/portal");

    const statusMessage =
      validated.data.status === "CONFIRMED"
        ? "Shift duty confirmed. Thank you for your faithful service!"
        : validated.data.status === "SUBSTITUTE_REQUESTED"
        ? "Substitute request submitted. Department coordinators have been notified to reassign your post."
        : "Shift response recorded.";

    return {
      success: true,
      message: statusMessage,
      data: updated,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to update shift response.",
    };
  }
}
