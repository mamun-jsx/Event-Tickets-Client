import CtaActionsTable from "@/components/Admin-Components/CtaActionsTable";

export const instant = false;

export default function CtaActionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">CTA Actions</h2>
        <p className="text-sm text-ink/65">
          View all emails submitted from the footer Get in Touch section.
        </p>
      </div>

      <CtaActionsTable />
    </div>
  );
}
