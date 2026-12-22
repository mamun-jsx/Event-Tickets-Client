import { Suspense } from "react";
import LoginForm from "@/components/SignUp-SignIn/LoginForm";

export default function LoginPage() {
  return (
    <section className="flex min-h-[calc(100vh-8rem)] items-center justify-center bg-white px-4 py-12 sm:px-6">
      <Suspense
        fallback={
          <div className="flex h-40 items-center justify-center">
            <span className="loading loading-spinner loading-md text-brand-primary" />
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </section>
  );
}
