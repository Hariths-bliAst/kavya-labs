"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import {
  AlertCircle,
  ArrowLeft,
  Info,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const AUTH_ERRORS = {
  AccessDenied:
    "Google sign-in was cancelled or access was denied. You can try again below.",
  OAuthSignin:
    "Could not start Google sign-in. Please verify your OAuth credentials and try again.",
  OAuthCallback:
    "Google sign-in could not be completed. Check your OAuth redirect URI and try again.",
  OAuthAccountNotLinked:
    "This email is already associated with another sign-in method.",
  Configuration:
    "Authentication environment variables are not configured properly on the server.",
  Default: "Unable to sign in right now. Please try again shortly.",
};

export default function LoginCard({
  errorCode = "",
  callbackUrl = "/dashboard",
  authConfig = {
    googleConfigured: false,
    dbConfigured: false,
    secretConfigured: false,
    isFullyConfigured: false,
  },
}) {
  const [loading, setLoading] = useState(false);
  const [clientError, setClientError] = useState("");

  const mappedUrlError = errorCode
    ? AUTH_ERRORS[errorCode] || AUTH_ERRORS.Default
    : "";
  const activeError = clientError || mappedUrlError;

  const handleGoogleSignIn = async () => {
    setClientError("");

    if (!authConfig.isFullyConfigured) {
      setClientError(
        "Google sign-in is not configured yet. Add DATABASE_URL, NEXTAUTH_SECRET, GOOGLE_CLIENT_ID, and GOOGLE_CLIENT_SECRET to .env.local or Vercel Project Settings."
      );
      return;
    }

    setLoading(true);
    try {
      const result = await signIn("google", { callbackUrl });
      if (result?.error) {
        setClientError(AUTH_ERRORS[result.error] || AUTH_ERRORS.Default);
        setLoading(false);
      }
    } catch {
      setClientError(AUTH_ERRORS.Default);
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-slate-950 px-4 py-12 text-white sm:px-6">
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link
            href="/"
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
          >
            <BrandLogo variant="light" />
          </Link>
        </div>

        <div className="rounded-2xl border border-white/15 bg-slate-900/90 p-6 shadow-2xl shadow-indigo-950/50 backdrop-blur-sm sm:p-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-200">
              <ShieldCheck
                className="h-3.5 w-3.5 text-emerald-400"
                aria-hidden="true"
              />
              <span>Google OAuth · Workspace Access</span>
            </span>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-white">
              Sign in to Kavya Labs
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Access your team workspace with your Google account.
            </p>
          </div>

          {!authConfig.isFullyConfigured && !activeError && (
            <div
              role="status"
              className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200"
            >
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                aria-hidden="true"
              />
              <span>
                Environment setup required: configure{" "}
                <code className="font-mono text-amber-100">DATABASE_URL</code>,{" "}
                <code className="font-mono text-amber-100">
                  NEXTAUTH_SECRET
                </code>
                , and Google OAuth credentials in{" "}
                <code className="font-mono text-amber-100">.env.local</code> or
                Vercel Project Settings before signing in.
              </span>
            </div>
          )}

          {activeError && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-200"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                aria-hidden="true"
              />
              <span>{activeError}</span>
            </div>
          )}

          <div className="mt-6">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white px-4 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              {loading ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin text-slate-700"
                    aria-hidden="true"
                  />
                  <span>Redirecting to Google...</span>
                </>
              ) : (
                <>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-4.5 w-4.5 shrink-0"
                  >
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            Sessions are persisted in Neon PostgreSQL via Prisma.
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Kavya Labs</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
