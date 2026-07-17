import AdminShell from "@/components/admin/AdminShell";
import { AdminForm, AdminInput, AdminTextarea, AdminSelect } from "@/components/admin/AdminForm";
import { requirePermission } from "@/lib/cms/actions/auth";
import { saveNews, getEntityById } from "@/lib/cms/actions/content";
import type { CMSNews } from "@/lib/cms/types";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditNewsPage({ params }: Props) {
 const user = await requirePermission("news.write");
 const { id } = await params;
 const isNew = id === "new";
 const article = isNew ? null : await getEntityById<CMSNews>("news", id);
 if (!isNew && !article) notFound();

 return (
 <AdminShell user={user} title={isNew ? "New Article" : "Edit Article"} description={article?.title}>
 <AdminForm action={saveNews} backHref="/admin/news">
 {article && <input type="hidden" name="id" value={article.id} />}
 <div className="grid gap-4 sm:grid-cols-2">
 <AdminInput label="Title" name="title" required defaultValue={article?.title} />
 <AdminInput label="Slug" name="slug" required defaultValue={article?.slug} />
 <AdminInput label="Category" name="category" defaultValue={article?.category} />
 <AdminInput label="Tags (comma-separated)" name="tags" defaultValue={article?.tags.join(", ")} />
 <AdminInput label="Featured Image URL" name="featuredImage" defaultValue={article?.featuredImage} />
 <AdminInput label="Publish Date" name="publishDate" type="date" defaultValue={article?.publishDate?.split("T")[0]} />
 <AdminInput label="Schedule Date (optional)" name="scheduledDate" type="datetime-local" />
 <AdminSelect label="Status" name="status" options={[{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }, { value: "archived", label: "Archived" }]} defaultValue={article?.status ?? "draft"} />
 <AdminSelect label="Locale" name="locale" options={[{ value: "en", label: "English" }, { value: "ar", label: "Arabic" }]} defaultValue={article?.locale ?? "en"} />
 </div>
 <label className="flex items-center gap-2 text-sm">
 <input type="checkbox" name="featured" defaultChecked={article?.featured} className="accent-accent" />
 Featured article
 </label>
 <AdminTextarea label="Excerpt" name="excerpt" defaultValue={article?.excerpt} />
 <AdminTextarea label="Content" name="content" defaultValue={article?.content} rows={10} />
 <fieldset className="rounded-xl border border-border p-4">
 <legend className="px-2 text-sm font-semibold">SEO & OpenGraph</legend>
 <div className="grid gap-4 sm:grid-cols-2">
 <AdminInput label="SEO Title" name="seoTitle" defaultValue={article?.seo.title} />
 <AdminInput label="Keywords" name="seoKeywords" defaultValue={article?.seo.keywords.join(", ")} />
 <AdminTextarea label="SEO Description" name="seoDescription" defaultValue={article?.seo.description} className="sm:col-span-2" />
 </div>
 </fieldset>
 </AdminForm>
 </AdminShell>
 );
}
