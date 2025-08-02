import { z } from 'zod';

export const LoginSchema = z.object({
  username: z.string().min(1, { message: "Username is required." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export const RegisterSchema = z.object({
  username: z.string().min(3, { message: "Username must be at least 3 characters long." }),
  jobs: z.enum(['CS', 'Teknisi'], {
    required_error: "You need to select a job type.",
  }),
  password: z.string().min(8, { message: "Password must be at least 8 characters long." }),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export const ForgotPasswordSchema = z.object({
  cabang: z.string().min(1, { message: "Cabang is required." }),
});
