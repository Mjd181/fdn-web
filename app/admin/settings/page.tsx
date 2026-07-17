import AdminShell from "@/components/admin/AdminShell";
import { AdminForm, AdminInput, AdminTextarea } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";
import { updateSettings } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
 const user = await requirePermission("settings.read");
 const store = await getStoreData();
 const s = store.settings;

 return (
 <AdminShell user={user} title="Settings" description="Website and company configuration">
 <AdminForm action={updateSettings} submitLabel="Save Settings">
 <fieldset className="rounded-xl border border-border p-4">
 <legend className="px-2 text-sm font-semibold">Company Information</legend>
 <div className="mt-2 grid gap-4 sm:grid-cols-2">
 <AdminInput label="Company Name" name="companyName" defaultValue={s.companyName} />
 <AdminInput label="Tagline" name="tagline" defaultValue={s.tagline} />
 <AdminInput label="Email" name="email" type="email" defaultValue={s.email} />
 <AdminInput label="Phone" name="phone" defaultValue={s.phone} />
 <AdminInput label="Address" name="address" defaultValue={s.address} className="sm:col-span-2" />
 <AdminTextarea label="Description" name="description" defaultValue={s.description} className="sm:col-span-2" />
 </div>
 </fieldset>

 <fieldset className="rounded-xl border border-border p-4">
 <legend className="px-2 text-sm font-semibold">Social Links</legend>
 <div className="mt-2 grid gap-4 sm:grid-cols-2">
 <AdminInput label="LinkedIn" name="linkedin" defaultValue={s.social.linkedin} />
 <AdminInput label="Twitter" name="twitter" defaultValue={s.social.twitter} />
 </div>
 </fieldset>

 <fieldset className="rounded-xl border border-border p-4">
 <legend className="px-2 text-sm font-semibold">SEO Defaults</legend>
 <div className="mt-2 grid gap-4 sm:grid-cols-2">
 <AdminInput label="Default OG Image" name="ogImage" defaultValue={s.seoDefaults.ogImage} className="sm:col-span-2" />
 </div>
 </fieldset>

 <fieldset className="rounded-xl border border-border p-4">
 <legend className="px-2 text-sm font-semibold">Analytics</legend>
 <AdminInput label="Google Analytics ID" name="gaId" defaultValue={s.analytics.googleAnalyticsId} placeholder="G-XXXXXXXXXX" />
 </fieldset>

 <div className="rounded-xl border border-border bg-surface p-4">
 <p className="text-sm font-semibold">Logos</p>
 <p className="mt-1 text-xs text-muted">Light: {s.logos.light} · Dark: {s.logos.dark} · Favicon: {s.logos.favicon}</p>
 </div>
 </AdminForm>
 </AdminShell>
 );
}
