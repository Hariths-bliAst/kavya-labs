import { redirect } from "next/navigation";
import LoginCard from "@/components/LoginCard";
import {
  getSafeServerSession,
  isGoogleAuthConfigured,
} from "@/lib/authOptions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sign In — Kavya Labs",
  description: "Sign in to your Kavya Labs workspace with Google.",
};

function sanitizeCallbackUrl(rawUrl) {
  if (
    typeof rawUrl === "string" &&
    rawUrl.startsWith("/") &&
    !rawUrl.startsWith("//")
  ) {
    return rawUrl;
  }
  return "/dashboard";
}

export default async function LoginPage({ searchParams }) {
  const session = await getSafeServerSession();
  if (session) {
    redirect("/dashboard");
  }

  const params = await searchParams;
  const errorCode = typeof params?.error === "string" ? params.error : "";
  const callbackUrl = sanitizeCallbackUrl(params?.callbackUrl);
  const isGoogleConfigured = isGoogleAuthConfigured();

  return (
    <LoginCard
      errorCode={errorCode}
      callbackUrl={callbackUrl}
      isGoogleConfigured={isGoogleConfigured}
    />
  );
}
