import { z } from "zod";

export const createOrderSchema = z.object({
  userId: z.string(),
  userName: z.string().min(3, "User name must be at least 3 characters"),
  userEmail: z.string().email("Invalid email address"),
  userPhone: z.string().optional(),
  userAddress: z.string(),
  status: z.enum([
    "pending",
    "confirmed",
    "processing",
    "ready_for_pickup",
    "completed",
    "cancelled",
    "rejected",
  ]),
});
