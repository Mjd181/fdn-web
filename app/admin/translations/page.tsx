import AdminShell from "@/components/admin/AdminShell";
import AdminTable from "@/components/admin/AdminTable";
import { AdminPageHeader, AdminCreateButton } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function TranslationsPage() {
 const user = await requirePermission("translations.read");
 const store = await getStoreData();

 const enCount = store.translations.filter((t) => t.locale === "en").length;
 const arCount = store.translations.filter((t) => t.locale === "ar").length;

 return (
 <AdminShell user={user} title="Translations" description="Manage English and Arabic content">
 <AdminPageHeader
 title="Translation Management"
 description={`${enCount} English · ${arCount} Arabic entries`}
 action={<AdminCreateButton href="/admin/translations/new" label="Add Translation" />}
 />

 <div className="mb-6 grid gap-4 sm:grid-cols-2">
 <div className="admin-card p-5">
 <p className="text-sm font-semibold text-foreground">🇬🇧 English</p>
 <p className="mt-1 text-2xl font-bold text-accent">{enCount}</p>
 <p className="text-xs text-muted">Primary language</p>
 </div>
 <div className="admin-card p-5">
 <p className="text-sm font-semibold text-foreground">🇦🇪 Arabic</p>
 <p className="mt-1 text-2xl font-bold text-accent">{arCount}</p>
 <p className="text-xs text-muted">RTL localization</p>
 </div>
 </div>

 <AdminTable
 data={store.translations}
 columns={[
 { key: "namespace", label: "Namespace" },
 { key: "key", label: "Key" },
 { key: "locale", label: "Locale", render: (t) => t.locale.toUpperCase() },
 { key: "value", label: "Value" },
 { key: "updatedAt", label: "Updated", render: (t) => new Date(t.updatedAt).toLocaleDateString() },
 ]}
 editHref={(t) => `/admin/translations/${t.id}`}
 />
 </AdminShell>
 );
}
