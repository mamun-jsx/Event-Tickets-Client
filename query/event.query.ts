"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import type {
  EventQueryParams,
  EventsListResponse,
  SingleEventResponse,
} from "@/types/event.type";

// Build URL query string from optional filter/search/sort/pagination params
const buildEventQueryString = (params: EventQueryParams = {}) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== null) {
      searchParams.set(key, String(value));
    }
  });

  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
};

// Reusable hook to fetch all events with server-side search, filter, sort, and pagination
export const useGetAllEvents = (params: EventQueryParams = {}) => {
  const queryString = buildEventQueryString(params);

  return useQuery<EventsListResponse>({
    queryKey: ["events", params],
    queryFn: () => fetchClient.get(`/events${queryString}`),
  });
};

// Reusable hook to fetch single event details by ID
export const useGetEventById = (id: string) => {
  return useQuery<SingleEventResponse>({
    queryKey: ["event", id],
    queryFn: () => fetchClient.get(`/events/${id}`),
    enabled: Boolean(id),
  });
};
