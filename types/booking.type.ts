import type { EventItem } from "@/types/event.type";

export interface BookingItem {
  _id: string;
  user: string;
  event: EventItem;
  quantity: number;
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  bookingStatus: "pending" | "confirmed" | "cancelled";
  stripeSessionId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  message: string;
  data: BookingItem;
}

export interface MyBookingsResponse {
  success: boolean;
  count: number;
  data: BookingItem[];
}
