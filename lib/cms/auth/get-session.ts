import { auth } from "@/lib/auth";
import { getSession as getLegacySession } from "./session";
import type { SessionUser } from "../types";

export async function getSession(): Promise<SessionUser | null> {
  try {
    const session = await auth();
    if (session?.user) {
      return {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name,
        role: session.user.role,
        customPermissions: session.user.customPermissions as SessionUser["customPermissions"],
        avatar: session.user.avatar ?? undefined,
        active: true,
        createdAt: "",
        updatedAt: "",
      };
    }
  } catch {
    // NextAuth unavailable — fall back to legacy
  }
  return getLegacySession();
}
