"use server";

import { revalidatePath } from "next/cache";
import { eventRegistrationSchema } from "../validation/event-registration.schema";
import { createEventRegistration } from "../services/event-registration.service";
import { getSessionUser } from "@/modules/auth/services/session.service";

export interface EventRegistrationActionResult {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  passToken?: string;
  redirectUrl?: string;
  ticketReference?: string;
}

export async function registerForEventAction(
  data: unknown
): Promise<EventRegistrationActionResult> {
  const result = eventRegistrationSchema.safeParse(data);

  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    result.error.errors.forEach((err) => {
      const field = err.path[0] as string;
      if (field) {
        fieldErrors[field] = err.message;
      }
    });

    return {
      success: false,
      error: "Please correct the errors in the registration form.",
      fieldErrors,
    };
  }

  const { eventSlug, fullName, email, phone, tier, childCareCount, specialNotes } =
    result.data;

  // Attempt registration
  const res = await createEventRegistration({
    eventSlug,
    fullName,
    email,
    phone,
    tier,
    childCareCount,
    specialNotes,
  });

  if (!res.success || !res.registration) {
    return {
      success: false,
      error: res.error || "Failed to register for event.",
    };
  }

  // Revalidate relevant pages
  revalidatePath(`/events`);
  revalidatePath(`/events/${eventSlug}`);
  revalidatePath(`/portal`);

  return {
    success: true,
    passToken: res.registration.passToken,
    redirectUrl: `/events/passes/${res.registration.passToken}`,
    ticketReference: res.registration.ticketReference,
  };
}
