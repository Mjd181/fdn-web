import AdminShell from "@/components/admin/AdminShell";
import AdminTable from "@/components/admin/AdminTable";
import { AdminPageHeader } from "@/components/admin/AdminForm";
import ApplicationStatusSelect from "@/components/admin/ApplicationStatusSelect";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function ApplicationsPage() {
 const user = await requirePermission("applications.read");
 const store = await getStoreData();

 return (
 <AdminShell user={user} title="Applications" description="Review job applications and candidate profiles">
 <AdminPageHeader title="Job Applications" description={`${store.applications.length} applications`} />
 <AdminTable
 data={store.applications}
 columns={[
 { key: "firstName", label: "Candidate", render: (a) => `${a.firstName} ${a.lastName}` },
 { key: "email", label: "Email" },
 { key: "phone", label: "Phone" },
 { key: "jobTitle", label: "Position" },
 { key: "status", label: "Interview Status", render: (a) => <ApplicationStatusSelect id={a.id} status={a.status} /> },
 { key: "createdAt", label: "Applied", render: (a) => new Date(a.createdAt).toLocaleDateString() },
 ]}
 />
 </AdminShell>
 );
}
