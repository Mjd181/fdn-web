import { generateId, updateStore } from "./store";
import type { AuditAction } from "./types";

export async function logAudit(params: {
  userId: string;
  userName: string;
  action: AuditAction;
  resource: string;
  resourceId?: string;
  details?: string;
  ip?: string;
}) {
  await updateStore((store) => {
    store.auditLogs.unshift({
      id: generateId(),
      ...params,
      createdAt: new Date().toISOString(),
    });
    if (store.auditLogs.length > 500) {
      store.auditLogs = store.auditLogs.slice(0, 500);
    }
  });
}
