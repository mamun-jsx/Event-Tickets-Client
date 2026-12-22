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

  if (params.search) query.append("search", params.search);
  if (params.category) query.append("category", params.category);
  if (params.status) query.append("status", params.status);
  if (params.organizer) query.append("organizer", params.organizer);
  if (params.sortBy) query.append("sortBy", params.sortBy);
  if (params.sortOrder) query.append("sortOrder", params.sortOrder);
  if (params.page) query.append("page", String(params.page));
  if (params.limit) query.append("limit", String(params.limit));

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
export const useGetMyEvents = (page: number = 1, limit: number = 7) => {
  return useQuery<MyEventsResponse>({
    queryKey: ["organizer-events", page, limit],
    queryFn: () => fetchClient.get(`/events/my-events?page=${page}&limit=${limit}`),
  });
};
