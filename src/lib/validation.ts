
import { z } from "zod";

// Phone number validation - supports UK formats
const phoneRegex = /^(\+44\s?7\d{3}|\(?07\d{3}\)?)\s?\d{3}\s?\d{3}$|^(\+44\s?[1-9]\d{8,9}|\(?0[1-9]\d{8,9}\)?)$/;

// Basic input sanitization
export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, ''); // Remove event handlers
};

// Validation schemas
export const comparisonFormSchema = z.object({
  name: z.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes")
    .transform(sanitizeInput),

  company: z.string()
    .max(100, "Company name must be less than 100 characters")
    .optional()
    .transform((val) => val ? sanitizeInput(val) : ''),

  phone: z.string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(phoneRegex, "Please enter a valid UK phone number")
    .transform(sanitizeInput),

  currentSupplier: z.string()
    .min(1, "Please select your current supplier")
    .refine((val) => [
      'british-gas', 'edf-energy', 'eon', 'sse',
      'scottish-power', 'npower', 'other'
    ].includes(val), "Please select a valid supplier"),

  email: z.string()
    .min(3, "Email is required")
    .max(100, "Email must be less than 100 characters")
    .email("Please enter a valid email address")
    .transform(sanitizeInput),

  areYouInContract: z.string()
    .min(1, "Please select an option")
    .refine((val) => ["yes", "no"].includes(val), "Please select a valid option"),

  postCode: z.string()
    .min(1, "Post code is required")
    .regex(/^[A-Za-z0-9\s]+$/, "Please enter a valid UK post code")
    .transform(sanitizeInput),

  category: z.string()
    .min(1, "Please select a category")
    .refine((val) => [
      'energy', 'gas-electric', 'business-energy',
      'waste', 'water', 'business-insurance', 'telecoms'
    ].includes(val), "Please select a valid category"),
});

export type ComparisonFormData = z.infer<typeof comparisonFormSchema>;
