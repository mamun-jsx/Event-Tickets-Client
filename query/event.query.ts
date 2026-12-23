"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import type {
  EventQueryParams,
  EventsListResponse,
  MyEventsResponse,
  SingleEventResponse,
} from "@/types/event.type";

// Fetch all events (with optional search, category, sort, and page)
export const useGetAllEvents = (params: EventQueryParams = {}) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, String(value));
    }
  });

  const queryString = query.toString();
  const url = queryString ? `/events?${queryString}` : "/events";

  return useQuery<EventsListResponse>({
    queryKey: ["events", params],
    queryFn: () => fetchClient.get(url),
  });
};

// Fetch one event by its MongoDB _id
export const useGetEventById = (id: string) => {
  return useQuery<SingleEventResponse>({
    queryKey: ["event", id],
    queryFn: () => fetchClient.get(`/events/${id}`),
    enabled: Boolean(id), // Only run when id is available
  });
};

// Fetch only the currently logged-in organizer's events (with pagination)
export const useGetMyEvents = (page: number = 1, limit: number = 9) => {
  return useQuery<MyEventsResponse>({
    queryKey: ["organizer-events", page, limit],
    queryFn: () => fetchClient.get(`/events/my-events?page=${page}&limit=${limit}`),
  });
};
