"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchClient } from "@/lib/api";

export interface SubscriberItem {
  _id: string;
  email: string;
  createdAt: string;
}

interface SubscribersResponse {
  success: boolean;
  data: SubscriberItem[];
}

const CtaActionsTable = () => {
  const { data, isLoading, isError, error, refetch } =
    useQuery<SubscribersResponse>({
      queryKey: ["subscribers"],
      queryFn: () => fetchClient.get("/subscribers"),
    });

  const subscribers = data?.data || [];

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-soft bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-brand-soft px-5 py-4">
        <h3 className="text-base font-bold text-ink">
          Footer Email Submissions
        </h3>
        <span className="rounded-full bg-brand-soft px-3 py-0.5 text-xs font-semibold text-brand-primary">
          {subscribers.length} Subscribers
        </span>
      </div>

      {isLoading && (
        <div className="p-8 text-center text-sm text-ink/60">
          Loading subscribers...
        </div>
      )}

      {isError && (
        <div className="p-8 text-center">
          <p className="text-sm font-semibold text-red-600">
            {(error as Error)?.message || "Failed to load subscribers"}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="btn btn-xs mt-3 border-brand-primary bg-transparent text-brand-primary hover:bg-brand-primary hover:text-white"
          >
            Try Again
          </button>
        </div>
      )}

      {!isLoading && !isError && subscribers.length === 0 && (
        <div className="p-8 text-center">
          <p className="text-sm font-semibold text-ink">
            No email submissions yet
          </p>
          <p className="mt-1 text-xs text-ink/60">
            Emails submitted from the footer Get in Touch form will appear here.
          </p>
        </div>
      )}

      {!isLoading && !isError && subscribers.length > 0 && (
        <div className="overflow-x-auto">
          <table className="table w-full text-sm text-ink">
            <thead className="bg-brand-soft/40 text-xs uppercase text-ink">
              <tr>
                <th>#</th>
                <th>Email</th>
                <th>Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((item, index) => {
                const formattedTime = new Date(item.createdAt).toLocaleString(
                  "en-US",
                  {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }
                );

                return (
                  <tr
                    key={item._id}
                    className="border-b border-brand-soft/60 last:border-b-0 hover:bg-brand-soft/20"
                  >
                    <td className="py-3.5 font-medium text-ink/70">
                      {index + 1}
                    </td>
                    <td className="py-3.5 font-semibold text-brand-primary">
                      {item.email}
                    </td>
                    <td className="py-3.5 text-ink/75">{formattedTime}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CtaActionsTable;
