import AdminShell from "@/components/admin/AdminShell";
import { AdminForm, AdminInput, AdminTextarea, AdminSelect } from "@/components/admin/AdminForm";
import { requirePermission } from "@/lib/cms/actions/auth";
import { saveJob, getEntityById } from "@/lib/cms/actions/content";
import type { CMSJob } from "@/lib/cms/types";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditJobPage({ params }: Props) {
 const user = await requirePermission("careers.write");
 const { id } = await params;
 const isNew = id === "new";
 const job = isNew ? null : await getEntityById<CMSJob>("jobs", id);
 if (!isNew && !job) notFound();

 return (
 <AdminShell user={user} title={isNew ? "New Job" : "Edit Job"} description={job?.title}>
 <AdminForm action={saveJob} backHref="/admin/careers">
 {job && <input type="hidden" name="id" value={job.id} />}
 <div className="grid gap-4 sm:grid-cols-2">
 <AdminInput label="Title" name="title" required defaultValue={job?.title} />
 <AdminInput label="Slug" name="slug" required defaultValue={job?.slug} />
 <AdminInput label="Department" name="department" defaultValue={job?.department} />
 <AdminInput label="Location" name="location" defaultValue={job?.location} />
 <AdminInput label="Employment Type" name="employmentType" defaultValue={job?.employmentType} />
 <AdminSelect label="Status" name="status" options={[{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }, { value: "archived", label: "Archived" }]} defaultValue={job?.status ?? "draft"} />
 <AdminSelect label="Locale" name="locale" options={[{ value: "en", label: "English" }, { value: "ar", label: "Arabic" }]} defaultValue={job?.locale ?? "en"} />
 </div>
 <AdminTextarea label="Description" name="description" defaultValue={job?.description} rows={8} />
 </AdminForm>
 </AdminShell>
 );
}
