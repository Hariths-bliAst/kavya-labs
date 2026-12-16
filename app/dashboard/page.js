import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  Database,
  Layers,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import SignOutButton from "@/components/SignOutButton";
import { getSafeServerSession } from "@/lib/authOptions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Workspace — Kavya Labs",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardPage() {
  const session = await getSafeServerSession();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const displayName = session.user.name || "Kavya Labs Member";
  const displayEmail = session.user.email || "No email provided";
  const userRole = session.user.role || "user";
  const userId = session.user.id || "pending";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Landing Page</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-medium text-emerald-700">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            Authenticated Session
          </span>
        </div>

        {/* Profile Header Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              {session.user.image ? (
                <Image
                  src={session.user.image}
                  alt={displayName}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full border border-slate-200 object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
                  {initials || "KL"}
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    Welcome, {displayName}
                  </h1>
                  <span className="rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-xs font-medium text-indigo-700">
                    role: {userRole}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm text-slate-600">
                  {displayEmail}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  User ID: {userId}
                </p>
              </div>
            </div>

            <SignOutButton />
          </div>
        </section>

        {/* Session Details Grid */}
        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <UserCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-sm font-semibold text-slate-900">
              Identity Provider
            </h2>
            <p className="mt-1 text-sm text-slate-600">Google OAuth 2.0</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Database className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-sm font-semibold text-slate-900">
              Session Store
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Neon PostgreSQL · Prisma
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-sm font-semibold text-slate-900">
              Access Scope
            </h2>
            <p className="mt-1 font-mono text-sm text-slate-600">{userRole}</p>
          </div>
        </section>

        {/* Workspace Overview Card */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Workspace Active
                </span>
                <h2 className="mt-1.5 text-lg font-bold text-slate-900">
                  Kavya Labs Workspace Ready
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                  Your authenticated Google account and session are persisted in
                  Neon PostgreSQL. Explore platform capabilities or review how
                  Kavya Labs connects your team knowledge sources below.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/#features"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
              >
                Explore Features
              </Link>
              <Link
                href="/#how-it-works"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                How It Works
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
