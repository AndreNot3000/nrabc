import { z } from "zod";

export const submitPrayerSchema = z.object({
  submitterName: z
    .string()
    .min(2, "Please enter your name (or check anonymous).")
    .max(100, "Name cannot exceed 100 characters."),
  isAnonymous: z.boolean().default(false),
  email: z
    .string()
    .email("Please provide a valid email address.")
    .optional()
    .or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  category: z.enum([
    "HEALING",
    "FAMILY",
    "DELIVERANCE",
    "FINANCIAL",
    "SALVATION",
    "GUIDANCE",
    "PRAISE",
    "GENERAL",
  ]),
  title: z
    .string()
    .max(120, "Title cannot exceed 120 characters.")
    .optional()
    .or(z.literal("")),
  content: z
    .string()
    .min(10, "Please describe your petition or praise with at least 10 characters.")
    .max(3000, "Prayer request cannot exceed 3,000 characters."),
  visibility: z.enum(["PASTORAL_ONLY", "CARE_INTERCESSORS", "PUBLIC_WALL"]),
  urgentCallback: z.boolean().default(false),
});

export type SubmitPrayerSchemaInput = z.infer<typeof submitPrayerSchema>;

export const sharePraiseReportSchema = z.object({
  prayerId: z.string().min(1, "Prayer ID is required."),
  praiseReportText: z
    .string()
    .min(10, "Please describe the testimony with at least 10 characters.")
    .max(3000, "Praise testimony cannot exceed 3,000 characters."),
  sharePublicly: z.boolean().default(true),
});

export type SharePraiseReportSchemaInput = z.infer<typeof sharePraiseReportSchema>;

export const pastoralNoteSchema = z.object({
  prayerId: z.string().min(1, "Prayer ID is required."),
  note: z
    .string()
    .min(5, "Pastoral counsel note must be at least 5 characters.")
    .max(2000, "Pastoral note cannot exceed 2,000 characters."),
});

export type PastoralNoteSchemaInput = z.infer<typeof pastoralNoteSchema>;
