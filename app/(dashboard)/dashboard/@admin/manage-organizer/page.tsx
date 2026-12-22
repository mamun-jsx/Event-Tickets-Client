import OrganizersManagementView from "@/components/Admin-Components/OrganizersManagementView";

export const instant = false;

export default function ManageOrganizerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">Manage Organizers</h2>
        <p className="text-sm text-ink/65">
          Select an organizer to view their profile information and published
          events.
        </p>
      </div>

      <OrganizersManagementView />
    </div>
  );
}
