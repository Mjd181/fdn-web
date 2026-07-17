import AdminShell from "@/components/admin/AdminShell";
import AdminTable, { StatusBadge } from "@/components/admin/AdminTable";
import { AdminPageHeader, AdminCreateButton } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function AdminNewsPage() {
 const user = await requirePermission("news.read");
 const store = await getStoreData();

 return (
 <AdminShell user={user} title="News" description="Manage news articles">
 <AdminPageHeader title="All Articles" description={`${store.news.length} articles`} action={<AdminCreateButton href="/admin/news/new" label="New Article" />} />
 <AdminTable data={store.news} columns={[
 { key: "title", label: "Title" },
 { key: "authorName", label: "Author" },
 { key: "category", label: "Category" },
 { key: "featured", label: "Featured", render: (n) => n.featured ? "★" : "—" },
 { key: "status", label: "Status", render: (n) => <StatusBadge status={n.status} /> },
 { key: "publishDate", label: "Publish Date" },
 ]} editHref={(n) => `/admin/news/${n.id}`} />
 </AdminShell>
 );
}
