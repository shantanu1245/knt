import { z } from "zod";

/**
 * Frontend validation schemas. Stage 2 must re-validate every payload on
 * the server with the same (shared) schemas — client validation is UX only.
 */

const name = z.string().trim().min(2, "Please enter at least 2 characters").max(80, "Please keep this under 80 characters");
const email = z.email("Please enter a valid email address").max(120);
const indianPhone = z
  .string()
  .trim()
  .regex(/^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/, "Enter a valid 10-digit Indian mobile number");
const message = z.string().trim().min(10, "Please add a few more details (10+ characters)").max(2000);
const pincode = z.string().trim().regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit PIN code");

export const enquiryTypes = ["general", "product", "bulk", "dealer", "careers"] as const;

export const contactSchema = z.object({
  name,
  email,
  phone: indianPhone,
  type: z.enum(enquiryTypes),
  subject: z.string().trim().min(3, "Please add a subject").max(120),
  message,
  consent: z.literal(true, { error: "Please agree so we can contact you" }),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const productEnquirySchema = z.object({
  name,
  email,
  phone: indianPhone,
  product: z.string().trim().min(2, "Tell us which product you are interested in").max(120),
  quantity: z.number({ error: "Enter a number" }).int("Whole numbers only").min(1, "At least 1").max(10000),
  city: z.string().trim().min(2, "Please enter your city").max(60),
  message: z.string().trim().max(2000).optional(),
});
export type ProductEnquiryInput = z.infer<typeof productEnquirySchema>;

export const projectTypes = [
  "Custom garden décor",
  "Waterfall or fountain",
  "Rock work",
  "Theming",
  "Climbing wall",
  "Outdoor installation",
  "Custom planters (bulk)",
] as const;

export const budgetRanges = ["Under ₹1 lakh", "₹1–5 lakh", "₹5–20 lakh", "Above ₹20 lakh", "Not sure yet"] as const;
export const timelines = ["Within 1 month", "1–3 months", "3–6 months", "Flexible"] as const;

export const customProjectSchema = z.object({
  name,
  email,
  phone: indianPhone,
  company: z.string().trim().max(120).optional(),
  projectType: z.enum(projectTypes, { error: "Choose a project type" }),
  location: z.string().trim().min(2, "Where is the site?").max(120),
  siteArea: z.string().trim().max(60).optional(),
  budget: z.enum(budgetRanges, { error: "Choose a budget range" }),
  timeline: z.enum(timelines, { error: "Choose a timeline" }),
  description: message,
  consent: z.literal(true, { error: "Please agree so we can contact you" }),
});
export type CustomProjectInput = z.infer<typeof customProjectSchema>;

export const quoteRequestSchema = z.object({
  name,
  email,
  phone: indianPhone,
  quantity: z.number({ error: "Enter a number" }).int().min(1, "At least 1").max(10000),
  customisation: z.string().trim().max(1000).optional(),
});
export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;

export const newsletterSchema = z.object({ email });
export type NewsletterInput = z.infer<typeof newsletterSchema>;

const password = z
  .string()
  .min(8, "At least 8 characters")
  .max(128)
  .regex(/[A-Za-z]/, "Include at least one letter")
  .regex(/\d/, "Include at least one number");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
  remember: z.boolean().optional(),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name,
    email,
    phone: indianPhone,
    password,
    confirmPassword: z.string(),
    terms: z.literal(true, { error: "Please accept the terms to continue" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
export type RegisterInput = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({ email });
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({ password, confirmPassword: z.string() })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export const profileSchema = z.object({ name, email, phone: indianPhone });
export type ProfileInput = z.infer<typeof profileSchema>;

export const addressSchema = z.object({
  label: z.string().trim().min(2, "e.g. Home, Office, Site").max(30),
  fullName: name,
  phone: indianPhone,
  line1: z.string().trim().min(5, "Enter house / building and street").max(120),
  line2: z.string().trim().max(120).optional(),
  city: z.string().trim().min(2, "Enter a city").max(60),
  state: z.string().trim().min(2, "Select a state").max(60),
  pincode,
  isDefault: z.boolean().optional(),
});
export type AddressInput = z.infer<typeof addressSchema>;

export const checkoutSchema = z
  .object({
    email,
    phone: indianPhone,
    shipping: addressSchema.omit({ label: true, isDefault: true }),
    billingSameAsShipping: z.boolean(),
    billing: addressSchema.omit({ label: true, isDefault: true }).optional(),
    delivery: z.enum(["standard", "express", "pickup"]),
    paymentMethod: z.enum(["upi", "card", "netbanking", "cod"]),
    gstin: z
      .string()
      .trim()
      .regex(/^$|^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, "Enter a valid 15-character GSTIN")
      .optional(),
    notes: z.string().trim().max(500).optional(),
  })
  .refine((data) => data.billingSameAsShipping || data.billing !== undefined, {
    path: ["billing"],
    message: "Enter a billing address",
  });
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const reviewSchema = z.object({
  author: name,
  rating: z.number().int().min(1, "Choose a rating").max(5),
  title: z.string().trim().min(3, "Add a short title").max(80),
  body: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(1000),
});
export type ReviewInput = z.infer<typeof reviewSchema>;

export const returnRequestSchema = z.object({
  orderId: z.string().min(1, "Choose an order"),
  type: z.enum(["cancellation", "return", "refund"]),
  reason: z.enum(["Damaged in transit", "Wrong item received", "Changed my mind", "Ordered by mistake", "Other"], {
    error: "Choose a reason",
  }),
  details: z.string().trim().min(10, "Please describe the issue (10+ characters)").max(1000),
});
export type ReturnRequestInput = z.infer<typeof returnRequestSchema>;

export const adminProductSchema = z.object({
  name: z.string().trim().min(2).max(120),
  sku: z.string().trim().regex(/^[A-Z0-9-]{4,24}$/, "Use 4–24 uppercase letters, digits or dashes"),
  category: z.string().min(1, "Choose a category"),
  price: z.number({ error: "Enter a number" }).min(0, "Price cannot be negative"),
  compareAtPrice: z.number({ error: "Enter a number" }).min(0).optional(),
  stock: z.number({ error: "Enter a number" }).int().min(0),
  material: z.string().min(1, "Choose a material"),
  description: z.string().trim().min(20, "Add a description (20+ characters)").max(4000),
  status: z.enum(["active", "draft", "archived"]),
});
export type AdminProductInput = z.infer<typeof adminProductSchema>;
