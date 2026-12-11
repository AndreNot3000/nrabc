import { z } from "zod";

export const updateProfileSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  phone: z.string().optional().or(z.literal("")),
  dateOfBirth: z.string().optional().or(z.literal("")),
  anniversaryDate: z.string().optional().or(z.literal("")),
  baptismDate: z.string().optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
  city: z.string().optional().or(z.literal("")),
  emergencyContactName: z.string().optional().or(z.literal("")),
  emergencyContactPhone: z.string().optional().or(z.literal("")),
});

export type UpdateProfileSchemaType = z.infer<typeof updateProfileSchema>;

export const familyMemberSchema = z.object({
  name: z.string().min(2, "Member name must be at least 2 characters"),
  role: z.enum(["PRIMARY", "SPOUSE", "CHILD", "DEPENDENT"]),
  dateOfBirth: z.string().optional().or(z.literal("")),
  allergiesNotes: z.string().optional().or(z.literal("")),
});

export type FamilyMemberSchemaType = z.infer<typeof familyMemberSchema>;

export const familyUnitSchema = z.object({
  familyName: z.string().min(2, "Family name must be at least 2 characters"),
  address: z.string().optional().or(z.literal("")),
});

export type FamilyUnitSchemaType = z.infer<typeof familyUnitSchema>;
