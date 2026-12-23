"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";

export interface DashboardStatsData {
  role: "attendee" | "organizer" | "admin";
  // Admin fields
  totalUsers?: number;
  totalOrganizers?: number;
  totalAttendees?: number;
  totalEvents?: number;
  ticketsSold?: number;
  totalRevenue?: number;
  cancelledBookings?: number;
  cancelledTickets?: number;
  cancelledAmount?: number;
  // Organizer fields
  publishedEvents?: number;
  // Attendee fields
  totalBookings?: number;
  ticketsBought?: number;
  totalSpent?: number;
  upcomingEvents?: number;
}

export interface DashboardStatsResponse {
  success: boolean;
  data: DashboardStatsData;
}

// Fetch role-based dashboard stats for the logged-in user
export const useGetDashboardStats = () => {
  return useQuery<DashboardStatsResponse>({
    queryKey: ["dashboard-stats"],
    queryFn: () => fetchClient.get("/dashboard/stats"),
  });
};
