import AdminShell from "@/components/admin/AdminShell";
import { AdminForm, AdminInput, AdminTextarea, AdminSelect } from "@/components/admin/AdminForm";
import { requirePermission } from "@/lib/cms/actions/auth";
import { saveProject, getEntityById } from "@/lib/cms/actions/content";
import type { CMSProject } from "@/lib/cms/types";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: Props) {
 const user = await requirePermission("projects.write");
 const { id } = await params;
 const isNew = id === "new";
 const project = isNew ? null : await getEntityById<CMSProject>("projects", id);
 if (!isNew && !project) notFound();

 return (
 <AdminShell user={user} title={isNew ? "New Project" : "Edit Project"} description={project?.title}>
 <AdminForm action={saveProject} backHref="/admin/projects">
 {project && <input type="hidden" name="id" value={project.id} />}
 <div className="grid gap-4 sm:grid-cols-2">
 <AdminInput label="Title" name="title" required defaultValue={project?.title} />
 <AdminInput label="Slug" name="slug" required defaultValue={project?.slug} />
 <AdminInput label="Client" name="client" defaultValue={project?.client} />
 <AdminInput label="Category" name="category" defaultValue={project?.category} />
 <AdminInput label="Location" name="location" defaultValue={project?.location} />
 <AdminInput label="Hero Image URL" name="heroImage" defaultValue={project?.heroImage} />
 <AdminSelect label="Status" name="status" options={[{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }, { value: "archived", label: "Archived" }]} defaultValue={project?.status ?? "draft"} />
 <AdminSelect label="Locale" name="locale" options={[{ value: "en", label: "English" }, { value: "ar", label: "Arabic" }]} defaultValue={project?.locale ?? "en"} />
 </div>
 <label className="flex items-center gap-2 text-sm">
 <input type="checkbox" name="featured" defaultChecked={project?.featured} className="accent-accent" />
 Featured project
 </label>
 <AdminTextarea label="Description" name="description" defaultValue={project?.description} />
 {project && project.gallery.length > 0 && (
 <div className="rounded-xl border border-border p-4">
 <p className="text-sm font-semibold">Gallery ({project.gallery.length} images)</p>
 <p className="text-xs text-muted">Manage gallery images in Media Library</p>
 </div>
 )}
 <fieldset className="rounded-xl border border-border p-4">
 <legend className="px-2 text-sm font-semibold">SEO</legend>
 <div className="grid gap-4 sm:grid-cols-2">
 <AdminInput label="SEO Title" name="seoTitle" defaultValue={project?.seo.title} />
 <AdminInput label="Keywords" name="seoKeywords" defaultValue={project?.seo.keywords.join(", ")} />
 <AdminTextarea label="SEO Description" name="seoDescription" defaultValue={project?.seo.description} className="sm:col-span-2" />
 </div>
 </fieldset>
 </AdminForm>
 </AdminShell>
 );
}
