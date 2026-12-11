import { z } from "zod";

export const volunteerApplicationSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name.")
    .max(100, "Name cannot exceed 100 characters."),
  email: z.string().email("Please provide a valid email address."),
  phone: z.string().min(7, "Please provide a valid phone number."),
  departmentCode: z.enum([
    "USHERS",
    "CHOIR",
    "MEDIA",
    "GREETERS",
    "TECHNICAL",
    "CHILDREN",
    "PRAYER",
  ]),
  spiritualGifts: z.string().max(300).optional().or(z.literal("")),
  experienceNotes: z.string().max(1000).optional().or(z.literal("")),
  preferredServiceTime: z.string().max(100).optional().or(z.literal("")),
});

export type VolunteerApplicationSchemaInput = z.infer<typeof volunteerApplicationSchema>;

export const assignShiftSchema = z.object({
  serviceDate: z.string().min(1, "Service date is required."),
  slotId: z.string().min(1, "Please select a service slot."),
  departmentCode: z.enum([
    "USHERS",
    "CHOIR",
    "MEDIA",
    "GREETERS",
    "TECHNICAL",
    "CHILDREN",
    "PRAYER",
  ]),
  roleName: z.string().min(2, "Please select or type a duty role."),
  volunteerId: z.string().min(1, "Please select a volunteer from the roster."),
  notes: z.string().max(500).optional().or(z.literal("")),
});

export type AssignShiftSchemaInput = z.infer<typeof assignShiftSchema>;

export const respondShiftSchema = z.object({
  assignmentId: z.string().min(1, "Shift assignment ID is required."),
  status: z.enum([
    "CONFIRMED",
    "PENDING_CONFIRMATION",
    "SUBSTITUTE_REQUESTED",
    "DECLINED",
  ]),
  substituteReason: z.string().max(500).optional().or(z.literal("")),
});

export type RespondShiftSchemaInput = z.infer<typeof respondShiftSchema>;
