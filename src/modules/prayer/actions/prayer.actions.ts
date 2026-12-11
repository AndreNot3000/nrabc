"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/modules/auth/services/session.service";
import {
  submitPrayerRequest,
  incrementPrayCount,
  convertToPraiseReport,
  addPastorNote,
} from "../services/prayer.service";
import {
  submitPrayerSchema,
  sharePraiseReportSchema,
  pastoralNoteSchema,
} from "../validation/prayer.schema";
import { PrayerUserContext } from "../types/prayer.types";

export interface ActionResult<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

/**
 * Server Action: Submit a confidential, intercessory, or public prayer petition
 */
export async function submitPrayerAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();

  const validated = submitPrayerSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please correct the highlighted errors.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  const userContext: PrayerUserContext | null = sessionUser
    ? {
        id: sessionUser.id,
        role: sessionUser.role,
        email: sessionUser.email,
      }
    : null;

  try {
    const prayer = await submitPrayerRequest(validated.data, userContext);

    revalidatePath("/prayer");
    revalidatePath("/portal/prayer");
    revalidatePath("/portal");

    const privacyLabel =
      validated.data.visibility === "PASTORAL_ONLY"
        ? "Confidential Pastoral Team"
        : validated.data.visibility === "CARE_INTERCESSORS"
        ? "Care Intercessory Team"
        : "Public Praise Wall";

    return {
      success: true,
      message: `Your prayer petition has been received and routed securely to the ${privacyLabel}.`,
      data: prayer,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to submit prayer request. Please try again.",
    };
  }
}

/**
 * Server Action: Community "I Prayed for This" / "Amen" increment
 */
export async function incrementPrayCountAction(
  prayerId: string
): Promise<{ success: boolean; count?: number; message?: string }> {
  try {
    const res = await incrementPrayCount(prayerId);
    if (!res.success) {
      return { success: false, message: "Prayer item not found." };
    }

    revalidatePath("/prayer");
    return { success: true, count: res.newCount };
  } catch (err: any) {
    return { success: false, message: err.message || "Could not record intercession." };
  }
}

/**
 * Server Action: Convert answered petition into a Praise Report
 */
export async function sharePraiseReportAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";
  const userRole = sessionUser ? sessionUser.role : "MEMBER";

  const validated = sharePraiseReportSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please describe your praise testimony.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const prayer = await convertToPraiseReport(
      validated.data.prayerId,
      validated.data.praiseReportText,
      validated.data.sharePublicly,
      { id: userId, role: userRole }
    );

    revalidatePath("/prayer");
    revalidatePath("/portal/prayer");
    revalidatePath("/portal");

    return {
      success: true,
      message: "Praise the Lord! Your praise testimony has been celebrated.",
      data: prayer,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to submit praise report.",
    };
  }
}

/**
 * Server Action: Pastoral care follow-up counsel note
 */
export async function addPastoralCounselNoteAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  if (!sessionUser || (sessionUser.role !== "PASTOR" && sessionUser.role !== "SUPER_ADMIN")) {
    return {
      success: false,
      message: "Ecclesiastical authorization error: Pastoral credentials required.",
    };
  }

  const validated = pastoralNoteSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Invalid pastoral note format.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const prayer = await addPastorNote(
      validated.data.prayerId,
      validated.data.note,
      { id: sessionUser.id, role: sessionUser.role }
    );

    revalidatePath("/prayer");
    revalidatePath("/portal/prayer");
    revalidatePath("/portal");

    return {
      success: true,
      message: "Pastoral care follow-up note successfully logged.",
      data: prayer,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to log pastoral counsel note.",
    };
  }
}
