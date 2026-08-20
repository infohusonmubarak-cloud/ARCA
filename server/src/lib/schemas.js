import { z } from "zod";

// Shared primitives
const email = z.string().trim().min(1).max(254).email();
const shortText = (max) => z.string().trim().min(1).max(max);
const optionalText = (max) => z.string().trim().max(max).optional().or(z.literal(""));
const honeypot = z.string().max(200).optional().or(z.literal(""));

export const contactSchema = z.object({
  name: shortText(200),
  email,
  subject: shortText(300),
  message: shortText(5000),
  website: honeypot, // honeypot field — real users leave it empty
});

export const volunteerSchema = z.object({
  name: shortText(200),
  email,
  phone: optionalText(40),
  interestArea: shortText(200),
  message: optionalText(5000),
  website: honeypot,
});

export const newsletterSchema = z.object({
  email,
  website: honeypot,
});

export const donationCheckoutSchema = z.object({
  amountCents: z.number().int().min(100).max(100_000_00),
  frequency: z.enum(["ONE_TIME", "MONTHLY"]),
  donorName: shortText(200),
  donorEmail: email,
  website: honeypot,
});

export const adminLoginSchema = z.object({
  email,
  password: shortText(200),
  totpCode: z
    .string()
    .trim()
    .regex(/^\d{6}$/)
    .optional(),
});

export const refreshSchema = z.object({
  refreshToken: shortText(200),
});

export const totpEnableSchema = z.object({
  token: z.string().trim().regex(/^\d{6}$/),
});

export const patchContactedSchema = z.object({
  contacted: z.boolean(),
});

export const patchReadSchema = z.object({
  read: z.boolean(),
});
