import AdminShell from "@/components/admin/AdminShell";
import ChangePasswordForm from "@/components/admin/ChangePasswordForm";
import { requireSession } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function ChangePasswordPage() {
 const user = await requireSession();
 return (
 <AdminShell user={user} title="Change Password" description="Update your account password">
 <ChangePasswordForm />
 </AdminShell>
 );
}
