import type { NextAuthConfig } from "next-auth";
import type { Role } from "@/lib/cms/types";

export const authConfig: NextAuthConfig = {
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id!;
        token.role = (user as { role?: Role }).role ?? "viewer";
        token.customPermissions = (user as { customPermissions?: string[] }).customPermissions;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as Role;
        session.user.customPermissions = token.customPermissions as string[];
      }
      return session;
    },
  },
  providers: [],
  trustHost: true,
};
