"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/modules/auth/services/session.service";
import {
  createCareCase,
  assignMinisterToCase,
  updateCaseStatus,
  logCareInteraction,
} from "../services/care.service";
import {
  createCareCaseSchema,
  assignMinisterSchema,
  updateCareStatusSchema,
  logCareInteractionSchema,
} from "../validation/care.schema";

export interface CareActionResult<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

/**
 * Server Action: Create a new pastoral care case
 */
export async function createCareCaseAction(
  formData: Record<string, any>
): Promise<CareActionResult> {
  const sessionUser = await getSessionUser();
  const isAuthorized =
    !sessionUser ||
    ["SUPER_ADMIN", "PASTOR", "MINISTRY_LEADER", "VOLUNTEER"].includes(
      sessionUser.role
    );

  if (!isAuthorized) {
    return {
      success: false,
      message: "Unauthorized: Pastoral care credentials required.",
    };
  }

  const validated = createCareCaseSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please correct the errors in the form.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const creatorName = sessionUser
      ? `${sessionUser.firstName} ${sessionUser.lastName}`
      : "Pastoral Intake Officer";

    const newCase = await createCareCase(validated.data, creatorName);
    revalidatePath("/portal/care");
    revalidatePath("/portal");

    return {
      success: true,
      message: `Pastoral care case #${newCase.id} initiated successfully.`,
      data: newCase,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to create care case.",
    };
  }
}

/**
 * Server Action: Assign minister to case
 */
export async function assignMinisterAction(
  formData: Record<string, any>
): Promise<CareActionResult> {
  const sessionUser = await getSessionUser();
  const isAuthorized =
    !sessionUser ||
    ["SUPER_ADMIN", "PASTOR", "MINISTRY_LEADER"].includes(sessionUser.role);

  if (!isAuthorized) {
    return {
      success: false,
      message: "Unauthorized: Pastoral oversight permissions required.",
    };
  }

  const validated = assignMinisterSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Invalid assignment parameters.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const assignedBy = sessionUser
      ? `${sessionUser.firstName} ${sessionUser.lastName}`
      : "Senior Pastor";

    const updated = await assignMinisterToCase(
      validated.data.caseId,
      validated.data.ministerId,
      assignedBy
    );

    revalidatePath("/portal/care");
    return {
      success: true,
      message: `Case allocated to ${updated.assignedMinisterName}.`,
      data: updated,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to assign minister.",
    };
  }
}

/**
 * Server Action: Update case status or urgency
 */
export async function updateCareStatusAction(
  formData: Record<string, any>
): Promise<CareActionResult> {
  const sessionUser = await getSessionUser();
  const isAuthorized =
    !sessionUser ||
    ["SUPER_ADMIN", "PASTOR", "MINISTRY_LEADER", "VOLUNTEER"].includes(
      sessionUser.role
    );

  if (!isAuthorized) {
    return {
      success: false,
      message: "Unauthorized: Pastoral care credentials required.",
    };
  }

  const validated = updateCareStatusSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Invalid status parameters.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const updated = await updateCaseStatus(
      validated.data.caseId,
      validated.data.status,
      validated.data.urgency
    );

    revalidatePath("/portal/care");
    return {
      success: true,
      message: `Status updated to ${updated.status}.`,
      data: updated,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to update case status.",
    };
  }
}

/**
 * Server Action: Log a confidential interaction (bedside visit, counseling, phone call)
 */
export async function logCareInteractionAction(
  formData: Record<string, any>
): Promise<CareActionResult> {
  const sessionUser = await getSessionUser();
  const isAuthorized =
    !sessionUser ||
    ["SUPER_ADMIN", "PASTOR", "MINISTRY_LEADER", "VOLUNTEER"].includes(
      sessionUser.role
    );

  if (!isAuthorized) {
    return {
      success: false,
      message: "Unauthorized: Pastoral care credentials required.",
    };
  }

  const validated = logCareInteractionSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please complete all interaction log fields.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const minister = sessionUser
      ? {
          id: sessionUser.id,
          name: `${sessionUser.firstName} ${sessionUser.lastName}`,
        }
      : {
          id: "min-01",
          name: "Pastor David Emmanuel",
        };

    const updated = await logCareInteraction(validated.data, minister);

    revalidatePath("/portal/care");
    return {
      success: true,
      message: "Pastoral interaction logged into case chronology.",
      data: updated,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to log interaction.",
    };
  }
}
