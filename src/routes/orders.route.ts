import { Router } from "express";
import {
  createCheckoutSession,
  createOrder,
  getOrderById,
  getOrders,
  updateOrderStatus,
} from "../controllers/orders.controller.ts";
import { authenticate, verifyAdmin } from "../middlewares/authenticate.ts";

const router = Router();

router.get("/", verifyAdmin, getOrders);
router.post("/", authenticate, createOrder);
router.patch("/:id", verifyAdmin, updateOrderStatus);
router.get("/:id", authenticate, getOrderById);
router.post("/create-checkout-session", authenticate, createCheckoutSession);

export default router;
