import { redirect } from "next/navigation";
import LoginCard from "@/components/LoginCard";
import { getSafeServerSession, isAuthConfigured } from "@/lib/authOptions";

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
  const authConfig = isAuthConfigured();

  return (
    <LoginCard
      errorCode={errorCode}
      callbackUrl={callbackUrl}
      authConfig={authConfig}
    />
  );
}
