export type UserRole = "attendee" | "organizer" | "admin";

export interface UserItem {
  _id: string;
  fullName: string;
  phone?: string;
  email: string;
  role: UserRole;
  isBlocked: boolean;
  authProvider: "local" | "google";
  createdAt: string;
  updatedAt: string;
}

export interface UsersListResponse {
  success: boolean;
  count: number;
  data: UserItem[];
}
