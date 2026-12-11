import { z } from "zod";

export const LivePrayerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address").or(z.literal("")).optional(),
  phone: z.string().optional().nullable(),
  request: z.string().min(5, "Please describe your prayer request (at least 5 characters)"),
  wantsPrivateCall: z.boolean().default(false),
});

export const SpiritualDecisionTypeEnum = z.enum([
  "FIRST_TIME_SALVATION",
  "REDEDICATION",
  "WATER_BAPTISM",
  "HOLY_SPIRIT_BAPTISM",
]);

export const SpiritualDecisionSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address so we can send your new believer guide"),
  phone: z.string().optional().nullable(),
  decisionType: SpiritualDecisionTypeEnum.default("FIRST_TIME_SALVATION"),
  notes: z.string().optional().nullable(),
});

export type LivePrayerInput = z.infer<typeof LivePrayerSchema>;
export type SpiritualDecisionInput = z.infer<typeof SpiritualDecisionSchema>;
