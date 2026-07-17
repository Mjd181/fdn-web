import AdminShell from "@/components/admin/AdminShell";
import AdminTable, { StatusBadge } from "@/components/admin/AdminTable";
import { AdminPageHeader } from "@/components/admin/AdminForm";
import { ExportFormsButton } from "@/components/admin/ExportFormsButton";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

const TYPE_LABELS: Record<string, string> = {
 contact: "Contact Messages",
 rfp: "RFP Requests",
 consultation: "Consultation Requests",
 partner: "Partner Requests",
 investor: "Investor Requests",
};

export default async function AdminFormsPage() {
 const user = await requirePermission("forms.read");
 const store = await getStoreData();

 const byType = Object.entries(TYPE_LABELS).map(([type, label]) => ({
 type,
 label,
 count: store.formSubmissions.filter((f) => f.type === type).length,
 new: store.formSubmissions.filter((f) => f.type === type && f.status === "new").length,
 }));

 return (
 <AdminShell user={user} title="Forms" description="Manage form submissions">
 <AdminPageHeader title="Form Submissions" description={`${store.formSubmissions.length} total submissions`} action={<ExportFormsButton />} />

 <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
 {byType.map((t) => (
 <div key={t.type} className="admin-card p-4">
 <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t.label}</p>
 <p className="mt-1 text-2xl font-bold text-foreground">{t.count}</p>
 {t.new > 0 && <p className="text-xs text-accent">{t.new} new</p>}
 </div>
 ))}
 </div>

 <AdminTable
 data={store.formSubmissions}
 columns={[
 { key: "type", label: "Type", render: (f) => TYPE_LABELS[f.type] ?? f.type },
 { key: "data", label: "Details", render: (f) => Object.entries(f.data).slice(0, 2).map(([k, v]) => `${k}: ${v}`).join(" · ") },
 { key: "status", label: "Status", render: (f) => <StatusBadge status={f.status} /> },
 { key: "createdAt", label: "Submitted", render: (f) => new Date(f.createdAt).toLocaleString() },
 ]}
 />
 </AdminShell>
 );
}
