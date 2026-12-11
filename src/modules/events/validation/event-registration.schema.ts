import { z } from "zod";

export const eventRegistrationSchema = z.object({
  eventSlug: z.string().min(1, "Event slug is required"),
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),
  email: z.string().email("Please provide a valid email address for receiving your QR pass"),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  tier: z.enum(["FREE_DELEGATE", "VIP_PARTNER", "MINISTER_PASS", "YOUTH_PASS"], {
    errorMap: () => ({ message: "Please select a valid pass tier" }),
  }),
  childCareCount: z
    .number()
    .int()
    .min(0)
    .max(6, "Maximum 6 children can be registered per family")
    .optional()
    .default(0),
  specialNotes: z
    .string()
    .max(500, "Notes cannot exceed 500 characters")
    .optional(),
});

export type EventRegistrationFormData = z.infer<typeof eventRegistrationSchema>;
