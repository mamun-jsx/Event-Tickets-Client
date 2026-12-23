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

export interface BookingCustomer {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
}

export interface AdminBookingItem extends Omit<BookingItem, "user"> {
  user: BookingCustomer | string;
}

export interface AdminBookingsResponse {
  success: boolean;
  count: number;
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  data: AdminBookingItem[];
}
