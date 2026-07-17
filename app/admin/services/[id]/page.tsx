import AdminShell from "@/components/admin/AdminShell";
import { AdminForm, AdminInput, AdminTextarea, AdminSelect } from "@/components/admin/AdminForm";
import { requirePermission } from "@/lib/cms/actions/auth";
import { saveService, getEntityById } from "@/lib/cms/actions/content";
import type { CMSService } from "@/lib/cms/types";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

const statusOptions = [{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }, { value: "archived", label: "Archived" }];
const localeOptions = [{ value: "en", label: "English" }, { value: "ar", label: "Arabic" }];

type Props = { params: Promise<{ id: string }> };

export default async function EditServicePage({ params }: Props) {
 const user = await requirePermission("services.write");
 const { id } = await params;
 const isNew = id === "new";
 const service = isNew ? null : await getEntityById<CMSService>("services", id);
 if (!isNew && !service) notFound();

 return (
 <AdminShell user={user} title={isNew ? "New Service" : "Edit Service"} description={service?.title}>
 <AdminForm action={saveService} backHref="/admin/services">
 {service && <input type="hidden" name="id" value={service.id} />}
 <div className="grid gap-4 sm:grid-cols-2">
 <AdminInput label="Title" name="title" required defaultValue={service?.title} />
 <AdminInput label="Short Title" name="shortTitle" defaultValue={service?.shortTitle} />
 <AdminInput label="Slug" name="slug" required defaultValue={service?.slug} />
 <AdminInput label="Category" name="category" defaultValue={service?.category} />
 <AdminInput label="Icon" name="icon" defaultValue={service?.icon ?? "technology"} />
 <AdminInput label="Hero Image URL" name="heroImage" defaultValue={service?.heroImage} />
 <AdminSelect label="Status" name="status" options={statusOptions} defaultValue={service?.status ?? "draft"} />
 <AdminSelect label="Locale" name="locale" options={localeOptions} defaultValue={service?.locale ?? "en"} />
 </div>
 <AdminTextarea label="Description" name="description" defaultValue={service?.description} />
 <fieldset className="rounded-xl border border-border p-4">
 <legend className="px-2 text-sm font-semibold">SEO</legend>
 <div className="mt-2 grid gap-4 sm:grid-cols-2">
 <AdminInput label="SEO Title" name="seoTitle" defaultValue={service?.seo.title} />
 <AdminInput label="Keywords" name="seoKeywords" defaultValue={service?.seo.keywords.join(", ")} />
 <AdminTextarea label="SEO Description" name="seoDescription" defaultValue={service?.seo.description} className="sm:col-span-2" />
 </div>
 </fieldset>
 </AdminForm>
 </AdminShell>
 );
}
