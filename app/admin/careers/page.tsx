import AdminShell from "@/components/admin/AdminShell";
import AdminTable, { StatusBadge } from "@/components/admin/AdminTable";
import { AdminPageHeader, AdminCreateButton } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminCareersPage() {
 const user = await requirePermission("careers.read");
 const store = await getStoreData();

 return (
 <AdminShell user={user} title="Careers" description="Manage job postings and applications">
 <AdminPageHeader
 title="Job Postings"
 description={`${store.jobs.length} jobs · ${store.applications.length} applications`}
 action={
 <div className="flex gap-3">
 <Link href="/admin/careers/applications" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface">
 Applications
 </Link>
 <AdminCreateButton href="/admin/careers/new" label="Post Job" />
 </div>
 }
 />
 <AdminTable data={store.jobs} columns={[
 { key: "title", label: "Title" },
 { key: "department", label: "Department" },
 { key: "location", label: "Location" },
 { key: "employmentType", label: "Type" },
 { key: "status", label: "Status", render: (j) => <StatusBadge status={j.status} /> },
 ]} editHref={(j) => `/admin/careers/${j.id}`} />
 </AdminShell>
 );
}
