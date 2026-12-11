"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/modules/auth/services/session.service";
import {
  getMemberProfile,
  updateMemberProfile,
  saveFamilyUnit,
  addFamilyMember,
  removeFamilyMember,
} from "../services/member-profile.service";
import {
  updateProfileSchema,
  familyMemberSchema,
  familyUnitSchema,
} from "../validation/member.schema";

export interface ActionResult<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

/**
 * Server Action: Update authenticated member profile
 */
export async function updateMemberProfileAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01"; // Fallback to demo member if previewing

  const validated = updateProfileSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please check the highlighted fields for errors.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const updated = await updateMemberProfile(userId, validated.data);
    revalidatePath("/portal");
    revalidatePath("/portal/profile");

    return {
      success: true,
      message: "Your profile information has been saved successfully.",
      data: updated,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to update profile.",
    };
  }
}

/**
 * Server Action: Save or update family unit
 */
export async function saveFamilyUnitAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const validated = familyUnitSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please provide a valid family name.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const family = await saveFamilyUnit(userId, validated.data.familyName, validated.data.address);
    revalidatePath("/portal");
    revalidatePath("/portal/profile");

    return {
      success: true,
      message: "Household details updated.",
      data: family,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to save household.",
    };
  }
}

/**
 * Server Action: Add a member to the household
 */
export async function addFamilyMemberAction(
  formData: Record<string, any>
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const validated = familyMemberSchema.safeParse(formData);
  if (!validated.success) {
    return {
      success: false,
      message: "Please check member details and try again.",
      errors: validated.error.flatten().fieldErrors,
    };
  }

  try {
    const member = await addFamilyMember(userId, validated.data);
    revalidatePath("/portal");
    revalidatePath("/portal/profile");

    return {
      success: true,
      message: `${member.name} has been added to your household.`,
      data: member,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to add household member.",
    };
  }
}

/**
 * Server Action: Remove a member from the household
 */
export async function removeFamilyMemberAction(
  memberId: string
): Promise<ActionResult> {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  try {
    const result = await removeFamilyMember(userId, memberId);
    if (!result.success) {
      return { success: false, message: "Member could not be found." };
    }

    revalidatePath("/portal");
    revalidatePath("/portal/profile");

    return {
      success: true,
      message: "Member removed from household successfully.",
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Failed to remove member.",
    };
  }
}
