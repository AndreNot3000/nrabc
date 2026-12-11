import { z } from "zod";

export const ServiceTimeItemSchema = z.object({
  id: z.string(),
  day: z.string().min(1, "Day is required (e.g., Sunday, Wednesday)"),
  time: z.string().min(1, "Time is required (e.g., 9:00 AM)"),
  title: z.string().min(1, "Service name is required (e.g., Celebration Service)"),
  description: z.string().optional(),
});

export const ChurchProfileSchema = z.object({
  name: z.string().min(2, "Church name must be at least 2 characters"),
  motto: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  email: z.string().email("Please enter a valid email address").or(z.literal("")).optional().nullable(),
  phone: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  country: z.string().default("Nigeria"),
  logoUrl: z.string().url("Must be a valid URL").or(z.literal("")).optional().nullable(),
  heroVideoUrl: z.string().url("Must be a valid URL").or(z.literal("")).optional().nullable(),
  facebookUrl: z.string().url("Must be a valid URL").or(z.literal("")).optional().nullable(),
  youtubeUrl: z.string().url("Must be a valid URL").or(z.literal("")).optional().nullable(),
  instagramUrl: z.string().url("Must be a valid URL").or(z.literal("")).optional().nullable(),
  serviceTimes: z.array(ServiceTimeItemSchema).default([]),
});

export type ServiceTimeItem = z.infer<typeof ServiceTimeItemSchema>;
export type ChurchProfileInput = z.infer<typeof ChurchProfileSchema>;
