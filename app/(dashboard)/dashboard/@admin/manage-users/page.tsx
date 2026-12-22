import UsersManagementTable from "@/components/Admin-Components/UsersManagementTable";

export const instant = false;

export default function ManageUsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">Manage Users</h2>
        <p className="text-sm text-ink/65">
          View all registered users, change roles, or block/unblock accounts.
        </p>
      </div>

      <UsersManagementTable />
    </div>
  );
}
