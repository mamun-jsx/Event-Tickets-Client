"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { fetchClient } from "@/lib/api";
import { AppAlert } from "@/lib/alert";
import { useAuth, type AuthUser } from "@/context/AuthContext";

interface GoogleLoginResponse {
  success: boolean;
  message: string;
  token: string;
  data: AuthUser;
}

export const LoginWithGoogle = () => {
  const router = useRouter();
  const { setAuth } = useAuth();

  // Send Google ID token to POST /auth/google on the Express backend
  const { mutate, isPending } = useMutation({
    mutationFn: (credential: string) =>
      fetchClient.post("/auth/google", {
        credential,
      }) as Promise<GoogleLoginResponse>,
    onSuccess: async (res) => {
      // Save user and JWT token into global AuthContext
      setAuth(res.data, res.token);

      await AppAlert.success(
        "Google Login Successful",
        `Welcome, ${res.data.fullName}!`
      );

      // Redirect to intended page (callbackUrl) or /dashboard
      const params = new URLSearchParams(window.location.search);
      const callbackUrl = params.get("callbackUrl") || "/dashboard";
      router.push(callbackUrl);
      router.refresh();
    },
    onError: (error: Error) => {
      AppAlert.error("Google Login Failed", error.message);
    },
  });

  const handleSuccess = (response: CredentialResponse) => {
    if (!response.credential) {
      AppAlert.error("Google Login Failed", "No credential received from Google.");
      return;
    }
    mutate(response.credential);
  };

  return (
    <div className="flex w-full flex-col items-center">
      {isPending ? (
        <button
          type="button"
          disabled
          className="btn w-full border-brand-accent bg-white text-ink opacity-70"
        >
          <span className="loading loading-spinner loading-sm text-brand-primary" />
          Signing in with Google...
        </button>
      ) : (
        <div className="flex w-full justify-center overflow-hidden rounded-lg">
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() =>
              AppAlert.error(
                "Google Login Failed",
                "Google sign-in was cancelled or failed."
              )
            }
            theme="outline"
            size="large"
            text="continue_with"
            shape="rectangular"
          />
        </div>
      )}
    </div>
  );
};
