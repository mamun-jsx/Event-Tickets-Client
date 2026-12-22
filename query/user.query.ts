"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import type { UsersListResponse } from "@/types/user.type";

// Fetch all registered users
export const useGetAllUsers = () => {
  return useQuery<UsersListResponse>({
    queryKey: ["users"],
    queryFn: () => fetchClient.get("/users"),
  });
};
