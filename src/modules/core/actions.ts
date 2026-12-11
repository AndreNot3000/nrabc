"use server";

import { revalidatePath } from "next/cache";
import { ChurchProfileSchema, ChurchProfileInput } from "./validation/church-profile.schema";
import { saveChurchProfile } from "./services/church-profile.service";

export interface ActionResult {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

export async function updateChurchProfileAction(
  data: ChurchProfileInput
): Promise<ActionResult> {
  const parsed = ChurchProfileSchema.safeParse(data);

  if (!parsed.success) {
    const formattedErrors = parsed.error.flatten().fieldErrors;
    return {
      success: false,
      message: "Please check the form for validation errors.",
      errors: formattedErrors,
    };
  }

  try {
    await saveChurchProfile(parsed.data);

    // Revalidate all pages that consume the dynamic church profile
    revalidatePath("/", "layout");
    revalidatePath("/about");
    revalidatePath("/visit");
    revalidatePath("/admin/settings");

    return {
      success: true,
      message: "Church profile and service schedule updated successfully!",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error?.message || "Failed to update church profile in database.",
    };
  }
}
