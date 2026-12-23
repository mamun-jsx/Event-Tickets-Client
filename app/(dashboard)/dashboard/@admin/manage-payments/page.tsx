import PaymentsManagementTable from "@/components/Admin-Components/PaymentsManagementTable";

export const instant = false;

export default function ManagePaymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">All Payments</h2>
        <p className="text-sm text-ink/65">
          Monitor all ticket bookings, payment statuses, and transactions across
          TickPluse.
        </p>
      </div>

      <PaymentsManagementTable />
    </div>
  );
}
