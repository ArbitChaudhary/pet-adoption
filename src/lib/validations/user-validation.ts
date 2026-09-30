import { z } from "zod";

export const createUserSchema = z
  .object({
    name: z.string().trim().min(3, "Name must be at least 3 characters"),
    email: z.string().trim().email("Invalid email address").toLowerCase(),
    password: z
      .string()
      .trim()
      .min(6, "Password must be at least 6 characters"),
    phoneNumber: z.string().trim().optional(),
  })
  .strict();
