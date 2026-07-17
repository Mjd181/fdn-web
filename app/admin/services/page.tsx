import AdminShell from "@/components/admin/AdminShell";
import AdminTable, { StatusBadge } from "@/components/admin/AdminTable";
import { AdminPageHeader, AdminCreateButton } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
 const user = await requirePermission("services.read");
 const store = await getStoreData();

 return (
 <AdminShell user={user} title="Services" description="Manage business divisions">
 <AdminPageHeader title="All Services" description={`${store.services.length} services`} action={<AdminCreateButton href="/admin/services/new" label="New Service" />} />
 <AdminTable data={store.services} columns={[
 { key: "title", label: "Title" },
 { key: "category", label: "Category" },
 { key: "slug", label: "Slug" },
 { key: "status", label: "Status", render: (s) => <StatusBadge status={s.status} /> },
 ]} editHref={(s) => `/admin/services/${s.id}`} />
 </AdminShell>
 );
}
