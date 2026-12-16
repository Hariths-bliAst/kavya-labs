import { getServerSession } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "@/lib/prisma";

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async session({ session, user, token }) {
      if (session?.user) {
        session.user.id = user?.id ?? token?.sub ?? null;
        session.user.role = user?.role ?? token?.role ?? "user";
      }
      return session;
    },
  },
};

export function isAuthConfigured() {
  const googleConfigured = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  );
  const dbConfigured = Boolean(process.env.DATABASE_URL);
  const secretConfigured = Boolean(process.env.NEXTAUTH_SECRET);

  return {
    googleConfigured,
    dbConfigured,
    secretConfigured,
    isFullyConfigured:
      googleConfigured && dbConfigured && secretConfigured,
  };
}

export async function getSafeServerSession() {
  if (!process.env.DATABASE_URL || !process.env.NEXTAUTH_SECRET) {
    return null;
  }

  try {
    return await getServerSession(authOptions);
  } catch (error) {
    console.error("Failed to retrieve NextAuth server session:", error);
    return null;
  }
}
