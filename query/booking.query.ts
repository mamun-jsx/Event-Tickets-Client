"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import type {
  AdminBookingsResponse,
  MyBookingsResponse,
} from "@/types/booking.type";

// Fetch all bookings & tickets for the currently logged-in Attendee
export const useGetMyBookings = () => {
  return useQuery<MyBookingsResponse>({
    queryKey: ["my-bookings"],
    queryFn: () => fetchClient.get("/bookings/my-bookings"),
  });
};

// Fetch all platform bookings & payments for Admin (with filter & pagination)
export const useGetAllBookings = (
  page: number = 1,
  limit: number = 10,
  paymentStatus: string = ""
) => {
  const query = new URLSearchParams();
  query.append("page", String(page));
  query.append("limit", String(limit));
  if (paymentStatus) query.append("paymentStatus", paymentStatus);

  return useQuery<AdminBookingsResponse>({
    queryKey: ["admin-bookings", page, limit, paymentStatus],
    queryFn: () => fetchClient.get(`/bookings?${query.toString()}`),
  });
};
