import { z } from "zod";

export const ContactCategoryEnum = z.enum([
  "GENERAL",
  "PASTORAL_COUNSELING",
  "BABY_DEDICATION",
  "WEDDING_INQUIRY",
  "TESTIMONY",
  "VOLUNTEER",
]);

export const ContactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please provide a valid email address"),
  phone: z.string().optional().nullable(),
  category: ContactCategoryEnum.default("GENERAL"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message cannot exceed 2000 characters"),
  // Honeypot field for bot/spam prevention - must be empty
  hpField: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type ContactFormInput = z.infer<typeof ContactFormSchema>;
