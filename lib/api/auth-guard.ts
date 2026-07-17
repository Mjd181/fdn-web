import { auth } from "@/lib/auth";
import { hasPermission } from "@/lib/cms/permissions";
import type { Permission, Role } from "@/lib/cms/types";
import { ApiError } from "@/lib/api/response";

export async function requireApiAuth(permission?: Permission) {
  const session = await auth();
  if (!session?.user) {
    throw new ApiError(401, "Unauthorized", "UNAUTHORIZED");
  }
  if (permission && !hasPermission(session.user.role as Role, permission, session.user.customPermissions as Permission[] | undefined)) {
    throw new ApiError(403, "Forbidden", "FORBIDDEN");
  }
  return session.user;
}
