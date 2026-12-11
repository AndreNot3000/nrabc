import { z } from "zod";

export const createCareCaseSchema = z.object({
  memberName: z
    .string()
    .min(2, "Member name is required.")
    .max(120, "Name cannot exceed 120 characters."),
  email: z
    .string()
    .email("Please provide a valid email address.")
    .optional()
    .or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  careType: z.enum([
    "HOSPITAL_VISIT",
    "BEREAVEMENT",
    "MARITAL_COUNSEL",
    "CRISIS_COUNSEL",
    "URGENT_CALL",
    "WELFARE_BENEVOLENCE",
    "NEW_CONVERT",
    "GENERAL_CARE",
  ]),
  urgency: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"]),
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters.")
    .max(150, "Subject cannot exceed 150 characters."),
  details: z
    .string()
    .min(10, "Details must be at least 10 characters.")
    .max(3000, "Details cannot exceed 3,000 characters."),
  location: z.string().max(200).optional().or(z.literal("")),
  assignedMinisterId: z.string().optional().or(z.literal("")),
});

export type CreateCareCaseSchemaInput = z.infer<typeof createCareCaseSchema>;

export const assignMinisterSchema = z.object({
  caseId: z.string().min(1, "Case ID is required."),
  ministerId: z.string().min(1, "Please select a minister."),
});

export type AssignMinisterSchemaInput = z.infer<typeof assignMinisterSchema>;

export const updateCareStatusSchema = z.object({
  caseId: z.string().min(1, "Case ID is required."),
  status: z.enum([
    "TRIAGE",
    "ASSIGNED",
    "IN_PROGRESS",
    "FOLLOWED_UP",
    "REFERRED",
    "RESOLVED",
  ]),
  urgency: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"]).optional(),
});

export type UpdateCareStatusSchemaInput = z.infer<typeof updateCareStatusSchema>;

export const logCareInteractionSchema = z.object({
  caseId: z.string().min(1, "Case ID is required."),
  interactionType: z.enum([
    "PHONE_CALL",
    "HOSPITAL_VISIT",
    "HOME_VISITATION",
    "COUNSELING_SESSION",
    "PRAYER_SESSION",
    "BENEVOLENCE_DISPATCH",
  ]),
  summary: z
    .string()
    .min(10, "Summary must be at least 10 characters.")
    .max(3000, "Summary cannot exceed 3,000 characters."),
  scriptureReferenced: z.string().max(200).optional().or(z.literal("")),
  followUpDate: z.string().optional().or(z.literal("")),
  updateStatusTo: z
    .enum([
      "TRIAGE",
      "ASSIGNED",
      "IN_PROGRESS",
      "FOLLOWED_UP",
      "REFERRED",
      "RESOLVED",
    ])
    .optional(),
});

export type LogCareInteractionSchemaInput = z.infer<typeof logCareInteractionSchema>;
