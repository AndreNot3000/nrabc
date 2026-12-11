import { z } from "zod";

export const givingCategoryEnum = z.enum([
  "TITHE",
  "GENERAL_OFFERING",
  "BUILDING_PROJECT",
  "MISSIONS",
  "THANKSGIVING",
  "FIRSTFRUITS",
  "WELFARE_BENEVOLENCE",
  "SPECIAL_SEED",
]);

export const givingFrequencyEnum = z.enum(["ONE_TIME", "MONTHLY"]);

export const currencyEnum = z.enum(["NGN", "USD", "GBP", "EUR"]);

export const givingFormSchema = z
  .object({
    amount: z
      .number({ invalid_type_error: "Please enter a valid amount" })
      .positive("Amount must be greater than zero"),
    currency: currencyEnum.default("NGN"),
    category: givingCategoryEnum.default("TITHE"),
    frequency: givingFrequencyEnum.default("ONE_TIME"),
    donorName: z.string().trim().optional(),
    donorEmail: z.string().trim().email("Please enter a valid email address for your payment receipt"),
    donorPhone: z.string().trim().optional(),
    notes: z.string().max(500, "Notes cannot exceed 500 characters").optional(),
    isAnonymous: z.boolean().default(false),
  })
  .refine(
    (data) => {
      if (data.isAnonymous) return true;
      return Boolean(data.donorName && data.donorName.trim().length >= 2);
    },
    {
      message: "Please enter your name or check 'Give Anonymously'",
      path: ["donorName"],
    }
  );

export type GivingFormValues = z.infer<typeof givingFormSchema>;
