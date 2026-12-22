import type { ReactNode } from "react";
import DashboardShell from "@/components/DashboardShell";

export default function DashboardLayout({
  children,
  attendee,
  organizer,
  admin,
}: {
  children: ReactNode;
  attendee: ReactNode;
  organizer: ReactNode;
  admin: ReactNode;
}) {
  return (
    <DashboardShell attendee={attendee} organizer={organizer} admin={admin}>
      {children}
    </DashboardShell>
  );
}
