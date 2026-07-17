import AdminShell from "@/components/admin/AdminShell";
import AdminTable from "@/components/admin/AdminTable";
import { AdminPageHeader } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function AuditLogsPage() {
 const user = await requirePermission("audit.read");
 const store = await getStoreData();

 return (
 <AdminShell user={user} title="Audit Logs" description="Track all system actions">
 <AdminPageHeader title="Audit Trail" description={`${store.auditLogs.length} logged events`} />
 <AdminTable
 data={store.auditLogs}
 columns={[
 { key: "createdAt", label: "Timestamp", render: (a) => new Date(a.createdAt).toLocaleString() },
 { key: "userName", label: "User" },
 { key: "action", label: "Action", render: (a) => <span className="capitalize">{a.action.replace("_", " ")}</span> },
 { key: "resource", label: "Resource" },
 { key: "resourceId", label: "Resource ID", render: (a) => a.resourceId ?? "—" },
 { key: "details", label: "Details", render: (a) => a.details ?? "—" },
 ]}
 emptyMessage="No audit logs yet"
 />
 </AdminShell>
 );
}
