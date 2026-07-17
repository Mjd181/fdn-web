import AdminShell from "@/components/admin/AdminShell";
import AdminStatCard from "@/components/admin/AdminStatCard";
import AdminChart from "@/components/admin/AdminChart";
import AdminTable, { StatusBadge } from "@/components/admin/AdminTable";
import { requireSession, getDashboardStats, getStoreData } from "@/lib/cms/actions/auth";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
 const user = await requireSession();
 const stats = await getDashboardStats();
 const store = await getStoreData();

 const recentActivity = store.auditLogs.slice(0, 8);
 const recentLogins = store.users
 .filter((u) => u.lastLogin)
 .sort((a, b) => (b.lastLogin ?? "").localeCompare(a.lastLogin ?? ""))
 .slice(0, 5);
 const latestMessages = store.formSubmissions.slice(0, 5);
 const latestApplications = store.applications.slice(0, 5);
 const latestNews = store.news.slice(0, 5);

 return (
 <AdminShell user={user} title="Dashboard" description="Enterprise content management overview">
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
 <AdminStatCard label="Total Pages" value={stats.pages} icon="◧" change="+2 this month" trend="up" />
 <AdminStatCard label="Published News" value={stats.publishedNews} icon="◉" change={`${stats.draftContent} drafts`} trend="neutral" />
 <AdminStatCard label="Open Applications" value={stats.applications} icon="◆" change="3 new today" trend="up" />
 <AdminStatCard label="New Messages" value={stats.forms} icon="✉" change="Requires attention" trend="up" />
 </div>

 <div className="mt-6 grid gap-6 lg:grid-cols-2">
 <AdminChart
 title="Content Overview"
 data={[
 { label: "Services", value: stats.services },
 { label: "Projects", value: stats.projects },
 { label: "News", value: stats.news },
 { label: "Jobs", value: stats.jobs },
 ]}
 />
 <AdminChart
 title="Form Submissions"
 type="line"
 data={[
 { label: "Contact", value: store.formSubmissions.filter((f) => f.type === "contact").length },
 { label: "RFP", value: store.formSubmissions.filter((f) => f.type === "rfp").length },
 { label: "Consult", value: store.formSubmissions.filter((f) => f.type === "consultation").length },
 { label: "Partner", value: store.formSubmissions.filter((f) => f.type === "partner").length },
 { label: "Investor", value: store.formSubmissions.filter((f) => f.type === "investor").length },
 ]}
 />
 </div>

 <div className="mt-6 grid gap-6 lg:grid-cols-3">
 <AdminChart
 title="Visitors (Placeholder)"
 data={[
 { label: "Mon", value: 1240 },
 { label: "Tue", value: 1580 },
 { label: "Wed", value: 1320 },
 { label: "Thu", value: 1890 },
 { label: "Fri", value: 2100 },
 { label: "Sat", value: 980 },
 { label: "Sun", value: 760 },
 ]}
 />
 <div className="admin-card p-5 lg:col-span-2">
 <h3 className="mb-4 text-sm font-semibold text-foreground">Quick Actions</h3>
 <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
 {[
 { href: "/admin/news/new", label: "New Article", icon: "◉" },
 { href: "/admin/projects/new", label: "New Project", icon: "◈" },
 { href: "/admin/careers/new", label: "Post Job", icon: "◆" },
 { href: "/admin/media", label: "Upload Media", icon: "▣" },
 ].map((action) => (
 <Link
 key={action.href}
 href={action.href}
 className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-accent/5"
 >
 <span aria-hidden>{action.icon}</span>
 {action.label}
 </Link>
 ))}
 </div>
 </div>
 </div>

 <div className="mt-6 grid gap-6 lg:grid-cols-2">
 <div>
 <h3 className="mb-3 text-sm font-semibold text-foreground">Latest Activity</h3>
 <AdminTable
 data={recentActivity}
 columns={[
 { key: "userName", label: "User" },
 { key: "action", label: "Action", render: (a) => <span className="capitalize">{a.action.replace("_", " ")}</span> },
 { key: "resource", label: "Resource" },
 { key: "createdAt", label: "Time", render: (a) => new Date(a.createdAt).toLocaleString() },
 ]}
 />
 </div>
 <div>
 <h3 className="mb-3 text-sm font-semibold text-foreground">Recent Logins</h3>
 <AdminTable
 data={recentLogins.map((u) => ({ ...u, id: u.id }))}
 columns={[
 { key: "name", label: "User" },
 { key: "email", label: "Email" },
 { key: "role", label: "Role", render: (u) => <span className="capitalize">{u.role.replace("_", " ")}</span> },
 { key: "lastLogin", label: "Last Login", render: (u) => u.lastLogin ? new Date(u.lastLogin).toLocaleString() : "—" },
 ]}
 />
 </div>
 </div>

 <div className="mt-6 grid gap-6 lg:grid-cols-3">
 <div>
 <h3 className="mb-3 text-sm font-semibold text-foreground">Latest Messages</h3>
 <AdminTable
 data={latestMessages}
 columns={[
 { key: "type", label: "Type", render: (m) => <span className="uppercase">{m.type}</span> },
 { key: "status", label: "Status", render: (m) => <StatusBadge status={m.status} /> },
 { key: "createdAt", label: "Date", render: (m) => new Date(m.createdAt).toLocaleDateString() },
 ]}
 editHref={(m) => `/admin/forms?highlight=${m.id}`}
 />
 </div>
 <div>
 <h3 className="mb-3 text-sm font-semibold text-foreground">Latest Applications</h3>
 <AdminTable
 data={latestApplications}
 columns={[
 { key: "firstName", label: "Candidate", render: (a) => `${a.firstName} ${a.lastName}` },
 { key: "jobTitle", label: "Position" },
 { key: "status", label: "Status", render: (a) => <StatusBadge status={a.status} /> },
 ]}
 editHref={() => "/admin/careers/applications"}
 />
 </div>
 <div>
 <h3 className="mb-3 text-sm font-semibold text-foreground">Latest News</h3>
 <AdminTable
 data={latestNews}
 columns={[
 { key: "title", label: "Title" },
 { key: "status", label: "Status", render: (n) => <StatusBadge status={n.status} /> },
 { key: "publishDate", label: "Date" },
 ]}
 editHref={(n) => `/admin/news/${n.id}`}
 />
 </div>
 </div>
 </AdminShell>
 );
}
