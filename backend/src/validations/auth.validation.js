import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(2).max(30),
  email: z.string().email(),
  password: z.string().min(4, "Password must be at least 4 characters").max(20),
  role: z.enum(["student", "teacher", "admin"]),
  department: z.string().min(2),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4, "password must be at least 4 characters").max(20),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const verifyOtpSchema = z.object({
  email: z.string().email(),

  otp: z.string().length(6, "OTP must be exactly 6 digits"),

  newPassword: z.string().min(8, "Password must be at least 8 characters"),
});

export const resendOtpSchema = z.object({
  email: z.string().email(),
});
