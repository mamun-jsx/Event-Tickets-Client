import type { CustomApiError } from "@/types/clientError.type";

// Backend base URL loaded from .env.local (defaults to localhost:5001)
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

// Read JWT token from localStorage on the client so protected routes always receive Authorization header
const getAuthHeaders = (): Record<string, string> => {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("auth_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Shared helper for POST, PUT, and PATCH requests with JSON or FormData body
async function sendWithBody(
  method: "POST" | "PUT" | "PATCH",
  endpoint: string,
  data: Record<string, unknown> | FormData
) {
  const isFormData = data instanceof FormData;
  const headers: Record<string, string> = {
    ...getAuthHeaders(),
  };
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    credentials: "include",
    body: isFormData ? data : JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const error: CustomApiError = new Error(errorData.message || "Request failed");
    error.data = errorData;
    throw error;
  }

  return res.json();
}

export const fetchClient = {
  // Fetch data from the backend (no caching so data stays fresh)
  get: async (endpoint: string) => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: getAuthHeaders(),
      credentials: "include",
      cache: "no-store",
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || "Request failed");
    }
    return res.json();
  },

  // Create a new resource on the backend
  post: (endpoint: string, data: Record<string, unknown> | FormData) =>
    sendWithBody("POST", endpoint, data),

  // Replace/update an existing resource completely
  put: (endpoint: string, data: Record<string, unknown> | FormData) =>
    sendWithBody("PUT", endpoint, data),

  // Partially update an existing resource
  patch: (endpoint: string, data: Record<string, unknown> | FormData) =>
    sendWithBody("PATCH", endpoint, data),

  // Delete a resource (optionally sending a JSON body)
  delete: async (endpoint: string, data?: Record<string, unknown>) => {
    const headers: Record<string, string> = {
      ...getAuthHeaders(),
    };
    const options: RequestInit = {
      method: "DELETE",
      headers,
      credentials: "include",
    };

    if (data) {
      headers["Content-Type"] = "application/json";
      options.body = JSON.stringify(data);
    }

    const res = await fetch(`${BASE_URL}${endpoint}`, options);
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || "Request failed");
    }
    return res.json();
  },
};
