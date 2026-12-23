import { Suspense } from "react";
import PaymentSuccessClient from "@/components/PaymentSuccessClient";

export default function PaymentSuccessPage() {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center bg-white px-4 py-12 sm:px-6">
      <Suspense
        fallback={
          <div className="flex h-44 items-center justify-center">
            <span className="loading loading-spinner loading-lg text-brand-primary" />
          </div>
        }
      >
        <PaymentSuccessClient />
      </Suspense>
    </section>
  );
}
