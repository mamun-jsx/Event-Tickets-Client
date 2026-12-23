"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import type { MyBookingsResponse } from "@/types/booking.type";

// Fetch all bookings & tickets for the currently logged-in Attendee
export const useGetMyBookings = () => {
  return useQuery<MyBookingsResponse>({
    queryKey: ["my-bookings"],
    queryFn: () => fetchClient.get("/bookings/my-bookings"),
  });
};
