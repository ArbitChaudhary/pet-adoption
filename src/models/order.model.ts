import mongoose, { Document, Schema } from "mongoose";

type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "ready_for_pickup"
  | "completed"
  | "cancelled"
  | "rejected";

type Dimension = "small" | "medium" | "large";

export interface IOrderItem {
  petId: string;
  breed: string;
  name?: string;
  price: number;
  category: string;
  gender?: string;
  age?: number;
  dimension?: Dimension;
  image?: string;
}

export interface IOrder extends Document {
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  userAddress: string;
  status: OrderStatus;
  totalAmount: number;
  orderItems: IOrderItem[];
  paymentIntentId?: string;
  paymentMethod?: string;
  paymentStatus?: string;
}

export const OrderItemSchema = new Schema(
  {
    petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true },
    breed: { type: String, required: true },
    name: { type: String },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    gender: { type: String },
    age: { type: Number },
    dimension: { type: String, enum: ["small", "medium", "large"] },
    image: { type: String },
  },
  { _id: false },
);

export const OrderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    userPhone: { type: String, required: true },
    userAddress: { type: String, required: true },
    orderItems: { type: [OrderItemSchema], required: true },
    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "processing",
        "ready_for_pickup",
        "completed",
        "cancelled",
        "rejected",
      ],
      default: "pending",
    },
    totalAmount: { type: Number, required: true },
    paymentIntentId: { type: String },
    paymentMethod: { type: String, required: true },
    paymentStatus: { type: String },
  },
  { timestamps: true },
);

export const Order = mongoose.model<IOrder>("Order", OrderSchema);
