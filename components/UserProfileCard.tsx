"use client";

import { useAuth } from "@/context/AuthContext";

// Reusable card showing the currently logged-in user's details in any dashboard
const UserProfileCard = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="rounded-2xl border border-brand-soft bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-lg font-extrabold uppercase text-brand-primary">
            {user.fullName?.charAt(0) || "U"}
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink">{user.fullName}</h2>
            <p className="text-sm text-ink/70">{user.email}</p>
            {user.phone && (
              <p className="text-xs text-ink/60">Phone: {user.phone}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-brand-soft px-3.5 py-1 text-xs font-bold capitalize text-brand-primary">
            {user.role}
          </span>
          <span className="rounded-full border border-brand-accent bg-white px-3 py-1 text-xs font-semibold text-brand-primary">
            Active
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;
