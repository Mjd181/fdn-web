import AdminShell from "@/components/admin/AdminShell";
import { AdminForm, AdminInput, AdminTextarea, AdminSelect } from "@/components/admin/AdminForm";
import { requirePermission } from "@/lib/cms/actions/auth";
import { savePage, getEntityById } from "@/lib/cms/actions/content";
import type { CMSPage } from "@/lib/cms/types";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

const statusOptions = [
 { value: "draft", label: "Draft" },
 { value: "published", label: "Published" },
 { value: "archived", label: "Archived" },
];

const localeOptions = [
 { value: "en", label: "English" },
 { value: "ar", label: "Arabic" },
];

type Props = { params: Promise<{ id: string }> };

export default async function EditPagePage({ params }: Props) {
 const user = await requirePermission("pages.write");
 const { id } = await params;
 const isNew = id === "new";
 const page = isNew ? null : await getEntityById<CMSPage>("pages", id);
 if (!isNew && !page) notFound();

 return (
 <AdminShell user={user} title={isNew ? "New Page" : "Edit Page"} description={page?.title}>
 <AdminForm action={savePage} backHref="/admin/pages">
 {page && <input type="hidden" name="id" value={page.id} />}
 <div className="grid gap-4 sm:grid-cols-2">
 <AdminInput label="Title" name="title" required defaultValue={page?.title} />
 <AdminInput label="Slug" name="slug" required defaultValue={page?.slug} />
 <AdminSelect label="Status" name="status" options={statusOptions} defaultValue={page?.status ?? "draft"} />
 <AdminSelect label="Locale" name="locale" options={localeOptions} defaultValue={page?.locale ?? "en"} />
 </div>
 <AdminTextarea label="Content" name="content" defaultValue={page?.content} rows={8} />
 <fieldset className="rounded-xl border border-border p-4">
 <legend className="px-2 text-sm font-semibold text-foreground">SEO & OpenGraph</legend>
 <div className="mt-2 grid gap-4 sm:grid-cols-2">
 <AdminInput label="SEO Title" name="seoTitle" defaultValue={page?.seo.title} />
 <AdminInput label="OG Image URL" name="ogImage" defaultValue={page?.seo.ogImage} />
 <AdminInput label="SEO Keywords (comma-separated)" name="seoKeywords" defaultValue={page?.seo.keywords.join(", ")} className="sm:col-span-2" />
 <AdminTextarea label="SEO Description" name="seoDescription" defaultValue={page?.seo.description} className="sm:col-span-2" />
 </div>
 </fieldset>
 </AdminForm>
 </AdminShell>
 );
}
