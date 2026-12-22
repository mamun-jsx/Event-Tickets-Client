"use client";

import { useState } from "react";
import CreateEventForm from "@/components/Event-Form/CreateEventForm";
import UpdateEventForm from "@/components/Event-Form/UpdateEventForm";
import MyEventsTable from "@/components/Event-Form/MyEventsTable";
import type { EventItem } from "@/types/event.type";

const ManageEventClient = () => {
  // Store the selected event when clicking "Edit" in the table
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">Manage Events</h2>
        <p className="text-sm text-ink/65">
          {editingEvent
            ? "Update your selected event on the left or click Cancel to create a new one."
            : "Create a new event on the left and view or manage your events on the right."}
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Switch between CreateEventForm and UpdateEventForm */}
        <div className="lg:col-span-5">
          {editingEvent ? (
            <UpdateEventForm
              key={editingEvent._id}
              event={editingEvent}
              onCancel={() => setEditingEvent(null)}
            />
          ) : (
            <CreateEventForm />
          )}
        </div>

        {/* Right: Logged-in Organizer Events Table */}
        <div className="h-full lg:col-span-7">
          <MyEventsTable
            onEditEvent={(ev) => setEditingEvent(ev)}
            onDeletedEvent={(deletedId) => {
              if (editingEvent?._id === deletedId) {
                setEditingEvent(null);
              }
            }}
            editingEventId={editingEvent?._id}
          />
        </div>
      </div>
    </div>
  );
};

export default ManageEventClient;
