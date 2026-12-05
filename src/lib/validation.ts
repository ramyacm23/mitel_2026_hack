import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
  remember: z.boolean().optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registrationSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name."),
    email: z.string().trim().email("Enter a valid email address."),
    contact: z
      .string()
      .trim()
      .regex(/^[0-9+\s-]{10,15}$/, "Enter a valid contact number."),
    college: z.string().trim().min(2, "Enter your college name."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registrationSchema>;

export const submissionSchema = z.object({
  presentationUrl: z
    .string()
    .trim()
    .url("Enter a valid presentation link."),
});

export type SubmissionFormValues = z.infer<typeof submissionSchema>;