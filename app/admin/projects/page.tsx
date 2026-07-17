import AdminShell from "@/components/admin/AdminShell";
import AdminTable, { StatusBadge } from "@/components/admin/AdminTable";
import { AdminPageHeader, AdminCreateButton } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
 const user = await requirePermission("projects.read");
 const store = await getStoreData();

 return (
 <AdminShell user={user} title="Projects" description="Manage portfolio projects">
 <AdminPageHeader title="All Projects" description={`${store.projects.length} projects`} action={<AdminCreateButton href="/admin/projects/new" label="New Project" />} />
 <AdminTable data={store.projects} columns={[
 { key: "title", label: "Title" },
 { key: "client", label: "Client" },
 { key: "category", label: "Category" },
 { key: "featured", label: "Featured", render: (p) => p.featured ? "★" : "—" },
 { key: "status", label: "Status", render: (p) => <StatusBadge status={p.status} /> },
 ]} editHref={(p) => `/admin/projects/${p.id}`} />
 </AdminShell>
 );
}
