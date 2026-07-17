import AdminShell from "@/components/admin/AdminShell";
import AdminTable, { StatusBadge } from "@/components/admin/AdminTable";
import { AdminPageHeader, AdminCreateButton } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function AdminPagesPage() {
 const user = await requirePermission("pages.read");
 const store = await getStoreData();

 return (
 <AdminShell user={user} title="Pages" description="Manage website pages">
 <AdminPageHeader
 title="All Pages"
 description={`${store.pages.length} pages`}
 action={<AdminCreateButton href="/admin/pages/new" label="New Page" />}
 />
 <AdminTable
 data={store.pages}
 columns={[
 { key: "title", label: "Title" },
 { key: "slug", label: "Slug" },
 { key: "locale", label: "Locale", render: (p) => p.locale.toUpperCase() },
 { key: "status", label: "Status", render: (p) => <StatusBadge status={p.status} /> },
 { key: "updatedAt", label: "Updated", render: (p) => new Date(p.updatedAt).toLocaleDateString() },
 ]}
 editHref={(p) => `/admin/pages/${p.id}`}
 />
 </AdminShell>
 );
}
