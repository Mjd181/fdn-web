import AdminShell from "@/components/admin/AdminShell";
import { AdminForm, AdminInput, AdminSelect } from "@/components/admin/AdminForm";
import { requirePermission } from "@/lib/cms/actions/auth";
import { saveUser, getEntityById } from "@/lib/cms/actions/content";
import { ROLE_LABELS } from "@/lib/cms/permissions";
import type { CMSUser, Role } from "@/lib/cms/types";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditUserPage({ params }: Props) {
 const user = await requirePermission("users.write");
 const { id } = await params;
 const isNew = id === "new";
 const editUser = isNew ? null : await getEntityById<CMSUser>("users", id);
 if (!isNew && !editUser) notFound();

 const roleOptions = (Object.keys(ROLE_LABELS) as Role[]).map((r) => ({
 value: r,
 label: ROLE_LABELS[r],
 }));

 return (
 <AdminShell user={user} title={isNew ? "New User" : "Edit User"} description={editUser?.name}>
 <AdminForm action={saveUser} backHref="/admin/users">
 {editUser && <input type="hidden" name="id" value={editUser.id} />}
 <div className="grid gap-4 sm:grid-cols-2">
 <AdminInput label="Name" name="name" required defaultValue={editUser?.name} />
 <AdminInput label="Email" name="email" type="email" required defaultValue={editUser?.email} />
 <AdminInput label={isNew ? "Password" : "New Password (leave blank to keep)"} name="password" type="password" required={isNew} />
 <AdminSelect label="Role" name="role" options={roleOptions} defaultValue={editUser?.role ?? "viewer"} />
 </div>
 {!isNew && (
 <label className="flex items-center gap-2 text-sm">
 <input type="checkbox" name="active" defaultChecked={editUser?.active} className="accent-accent" />
 Active account
 </label>
 )}
 <div className="rounded-xl border border-border bg-surface p-4">
 <p className="text-sm font-semibold text-foreground">Custom Permissions</p>
 <p className="mt-1 text-xs text-muted">Role-based permissions are applied automatically. Contact Super Admin to add custom permissions.</p>
 </div>
 </AdminForm>
 </AdminShell>
 );
}
