"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";
import { useAuth } from "@/context/AuthContext";
import { useGetAllUsers } from "@/query/user.query";
import type { UserItem, UserRole } from "@/types/user.type";

const UsersManagementTable = () => {
  const { user: currentUser } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("");

  const { data, isLoading, isError, error, refetch } = useGetAllUsers();

  // Mutation: change user role
  const roleMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: UserRole }) =>
      fetchClient.patch(`/users/${id}/role`, { role }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["users"] });
      AppAlert.success("Role Updated", "User role has been updated.");
    },
    onError: (err: Error) => {
      AppAlert.error("Failed to Update Role", err.message);
    },
  });

  // Mutation: block or unblock user
  const blockMutation = useMutation({
    mutationFn: ({ id, isBlocked }: { id: string; isBlocked: boolean }) =>
      fetchClient.patch(`/users/${id}/block`, { isBlocked }),
    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({ queryKey: ["users"] });
      AppAlert.success(
        variables.isBlocked ? "User Blocked" : "User Unblocked",
        `Account has been ${variables.isBlocked ? "blocked" : "unblocked"}.`
      );
    },
    onError: (err: Error) => {
      AppAlert.error("Action Failed", err.message);
    },
  });

  const handleRoleChange = async (target: UserItem, newRole: UserRole) => {
    if (target.role === newRole) return;
    const confirmed = await AppAlert.updateAnyData(
      `${target.fullName}'s role to "${newRole}"`
    );
    if (confirmed) {
      roleMutation.mutate({ id: target._id, role: newRole });
    }
  };

  const handleToggleBlock = async (target: UserItem) => {
    const nextBlocked = !target.isBlocked;
    const confirmed = nextBlocked
      ? await AppAlert.confirmBan(target.fullName)
      : await AppAlert.confirmUnban(target.fullName);

    if (confirmed) {
      blockMutation.mutate({ id: target._id, isBlocked: nextBlocked });
    }
  };

  const allUsers = data?.data || [];
  const filteredUsers = allUsers.filter((u) => {
    const matchesSearch =
      !search.trim() ||
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      (u.phone || "").includes(search);

    const matchesRole = !roleFilter || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-4">
      {/* Search & Role Filter */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-brand-soft bg-white p-4 shadow-sm sm:grid-cols-2">
        <input
          type="text"
          placeholder="Search by name, email, or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input w-full border-brand-accent bg-white text-ink placeholder:text-ink/40 focus:border-brand-primary focus:outline-none"
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="select w-full border-brand-accent bg-white text-ink focus:border-brand-primary focus:outline-none"
        >
          <option value="">All Roles</option>
          <option value="attendee">Attendee</option>
          <option value="organizer">Organizer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Users Table Card */}
      <div className="overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-brand-soft px-5 py-4">
          <h3 className="text-base font-bold text-ink">All Users</h3>
          <span className="rounded-full bg-brand-soft px-3 py-0.5 text-xs font-semibold text-brand-primary">
            {filteredUsers.length} Users
          </span>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex h-44 items-center justify-center">
            <span className="loading loading-spinner loading-md text-brand-primary" />
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="p-6 text-center">
            <p className="text-sm font-semibold text-red-600">
              {(error as Error)?.message || "Failed to load users."}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="btn btn-xs mt-3 border-none bg-brand-primary text-white hover:bg-brand-secondary"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && filteredUsers.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-sm font-semibold text-ink">No users found</p>
            <p className="mt-1 text-xs text-ink/60">
              Try adjusting your search or role filter.
            </p>
          </div>
        )}

        {/* Table */}
        {!isLoading && !isError && filteredUsers.length > 0 && (
          <div className="overflow-x-auto">
            <table className="table w-full text-sm text-ink">
              <thead className="bg-brand-soft/40 text-xs uppercase text-ink">
                <tr>
                  <th>User</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th className="text-right">Admin Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => {
                  const joinedDate = new Date(u.createdAt).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }
                  );
                  const isSelf = currentUser?._id === u._id;

                  return (
                    <tr
                      key={u._id}
                      className="border-b border-brand-soft/60 transition-colors last:border-b-0 hover:bg-brand-soft/20"
                    >
                      <td className="py-3.5">
                        <div className="font-bold text-ink">{u.fullName}</div>
                        <div className="text-xs text-ink/60">{u.email}</div>
                      </td>

                      <td className="py-3.5 text-ink/80">{u.phone || "—"}</td>

                      <td className="py-3.5">
                        <span className="rounded-md bg-brand-soft px-2.5 py-1 text-xs font-semibold capitalize text-brand-primary">
                          {u.role}
                        </span>
                      </td>

                      <td className="py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            u.isBlocked
                              ? "bg-red-100 text-red-700"
                              : "border border-brand-accent bg-white text-brand-primary"
                          }`}
                        >
                          {u.isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>

                      <td className="py-3.5 text-ink/75">{joinedDate}</td>

                      <td className="py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <select
                            aria-label={`Change role for ${u.fullName}`}
                            value={u.role}
                            disabled={isSelf || roleMutation.isPending}
                            onChange={(e) =>
                              handleRoleChange(u, e.target.value as UserRole)
                            }
                            className="select select-xs border-brand-accent bg-white capitalize text-ink focus:border-brand-primary focus:outline-none disabled:opacity-50"
                          >
                            <option value="attendee">attendee</option>
                            <option value="organizer">organizer</option>
                            <option value="admin">admin</option>
                          </select>

                          <button
                            type="button"
                            disabled={isSelf || blockMutation.isPending}
                            onClick={() => handleToggleBlock(u)}
                            className={`btn btn-xs border-none text-white disabled:opacity-50 ${
                              u.isBlocked
                                ? "bg-brand-primary hover:bg-brand-secondary"
                                : "bg-red-600 hover:bg-red-700"
                            }`}
                          >
                            {u.isBlocked ? "Unblock" : "Block"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UsersManagementTable;
