import { z } from "zod";

export const submitPrayerRequestSchema = z.object({
  content: z
    .string()
    .min(10, "Please describe your prayer request with at least 10 characters.")
    .max(2000, "Prayer request cannot exceed 2,000 characters."),
  category: z.string().min(2, "Please select a prayer category."),
  visibility: z.enum(["PASTORAL_ONLY", "CARE_INTERCESSORS", "PUBLIC_WALL"]),
});

export type SubmitPrayerRequestInput = z.infer<typeof submitPrayerRequestSchema>;

export const praiseReportSchema = z.object({
  prayerId: z.string().min(1, "Prayer ID is required."),
  praiseReportNotes: z
    .string()
    .min(5, "Please share a brief note on how God answered this prayer.")
    .max(2000, "Praise report notes cannot exceed 2,000 characters."),
});

export type PraiseReportInput = z.infer<typeof praiseReportSchema>;

export const volunteerConfirmationSchema = z.object({
  scheduleId: z.string().min(1, "Schedule ID is required."),
  status: z.enum(["CONFIRMED", "SUBSTITUTE_REQUESTED"]),
});

export type VolunteerConfirmationInput = z.infer<typeof volunteerConfirmationSchema>;
