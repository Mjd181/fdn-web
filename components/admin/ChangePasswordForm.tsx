"use client";

import { changePasswordAction } from "@/lib/cms/actions/auth";
import { AdminForm, AdminInput } from "@/components/admin/AdminForm";

export default function ChangePasswordForm() {
 return (
 <div className="mx-auto max-w-lg">
 <AdminForm action={changePasswordAction} submitLabel="Update Password" backHref="/admin">
 <AdminInput label="Current Password" name="current" type="password" required />
 <AdminInput label="New Password" name="password" type="password" required />
 <AdminInput label="Confirm New Password" name="confirm" type="password" required />
 <p className="text-xs text-muted">Minimum 8 characters with uppercase, lowercase, and number.</p>
 </AdminForm>
 </div>
 );
}
