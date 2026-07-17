import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";
import AdminToastContainer from "./AdminToast";
import type { SessionUser } from "@/lib/cms/types";

type AdminShellProps = {
 user: SessionUser;
 title: string;
 description?: string;
 children: React.ReactNode;
};

export default function AdminShell({ user, title, description, children }: AdminShellProps) {
 return (
 <div className="min-h-screen bg-background">
 <AdminSidebar user={user} />
 <div className="pl-64">
 <AdminHeader title={title} description={description} />
 <main className="p-6">{children}</main>
 </div>
 <AdminToastContainer />
 </div>
 );
}
