import { z } from "zod";

export const VisitRegistrationSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please provide a valid email address for your confirmation"),
  phone: z.string().min(8, "Please enter a valid phone number so we can text your parking details"),
  visitDate: z.string().min(1, "Please select the date you plan to visit"),
  serviceName: z.string().min(1, "Please select which service you will attend"),
  adultsCount: z.coerce.number().int().min(1).default(1),
  hasKids: z.boolean().default(false),
  childrenCount: z.coerce.number().int().min(0).default(0),
  specialAssistance: z.string().optional().nullable(),
  howDidYouHear: z.string().optional().nullable(),
});

export type VisitRegistrationInput = z.infer<typeof VisitRegistrationSchema>;
