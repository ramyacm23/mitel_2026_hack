import { z } from "zod";

export const emailSchema = z.string().trim().email("Enter a valid email address.");

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(8, "Password must be at least 8 characters."),
  remember: z.boolean(),
});

export const registrationSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100, "Name must be under 100 characters."),
  email: emailSchema,
  password: z.string().min(8, "Use at least 8 characters."),
  confirmPassword: z.string().min(1, "Confirm your password."),
  institution: z.string().trim().min(2, "Enter your college or institution."),
  phone: z.string().trim().regex(/^\+?[0-9\s()-]{8,20}$/, "Enter a valid phone number."),
}).refine((values) => values.password === values.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export const submissionSchema = z.object({
  problemId: z.string().min(1, "Select a problem statement."),
  projectTitle: z.string().trim().min(3, "Enter a project title.").max(120, "Title must be under 120 characters."),
  presentationUrl: z.string().trim().url("Enter a valid presentation link."),
  permission: z.boolean().refine((allowed) => allowed, "Confirm that the link can be viewed."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegistrationFormValues = z.infer<typeof registrationSchema>;
export type SubmissionFormValues = z.infer<typeof submissionSchema>;
