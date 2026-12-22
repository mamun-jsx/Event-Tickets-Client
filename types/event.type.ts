export interface EventOrganizer {
  _id: string;
  fullName: string;
  email: string;
}

export interface EventItem {
  _id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  date: string;
  price: number;
  totalSeats: number;
  availableSeats: number;
  image?: string;
  status: "upcoming" | "ongoing" | "completed" | "cancelled";
  organizer?: EventOrganizer | string;
  createdAt?: string;
  updatedAt?: string;
}

export interface EventPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface EventsListResponse {
  success: boolean;
  count: number;
  pagination: EventPagination;
  data: EventItem[];
}

export interface SingleEventResponse {
  success: boolean;
  data: EventItem;
}

export interface MyEventsResponse {
  success: boolean;
  count: number;
  pagination?: EventPagination;
  data: EventItem[];
}

export interface EventQueryParams {
  search?: string;
  category?: string;
  status?: string;
  organizer?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "price" | "date" | "createdAt" | "availableSeats";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}
