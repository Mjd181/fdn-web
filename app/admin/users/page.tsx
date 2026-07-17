import AdminShell from "@/components/admin/AdminShell";
import AdminTable from "@/components/admin/AdminTable";
import { AdminPageHeader, AdminCreateButton } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";
import { ROLE_LABELS } from "@/lib/cms/permissions";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
 const user = await requirePermission("users.read");
 const store = await getStoreData();

 return (
 <AdminShell user={user} title="Users" description="Manage admin users, roles, and permissions">
 <AdminPageHeader title="All Users" description={`${store.users.length} users`} action={<AdminCreateButton href="/admin/users/new" label="New User" />} />
 <AdminTable
 data={store.users.map((u) => ({
 id: u.id,
 name: u.name,
 email: u.email,
 role: u.role,
 active: u.active,
 lastLogin: u.lastLogin,
 }))}
 columns={[
 { key: "name", label: "Name" },
 { key: "email", label: "Email" },
 { key: "role", label: "Role", render: (u) => ROLE_LABELS[u.role as keyof typeof ROLE_LABELS] },
 { key: "active", label: "Active", render: (u) => u.active ? "✓" : "—" },
 { key: "lastLogin", label: "Last Login", render: (u) => u.lastLogin ? new Date(u.lastLogin).toLocaleString() : "Never" },
 ]}
 editHref={(u) => `/admin/users/${u.id}`}
 />
 </AdminShell>
 );
}
