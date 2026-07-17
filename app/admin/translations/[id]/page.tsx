import AdminShell from "@/components/admin/AdminShell";
import { AdminForm, AdminInput, AdminSelect } from "@/components/admin/AdminForm";
import { requirePermission } from "@/lib/cms/actions/auth";
import { saveTranslation, getEntityById } from "@/lib/cms/actions/content";
import type { TranslationEntry } from "@/lib/cms/types";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditTranslationPage({ params }: Props) {
 const user = await requirePermission("translations.write");
 const { id } = await params;
 const isNew = id === "new";
 const entry = isNew ? null : await getEntityById<TranslationEntry>("translations", id);
 if (!isNew && !entry) notFound();

 return (
 <AdminShell user={user} title={isNew ? "Add Translation" : "Edit Translation"}>
 <AdminForm action={saveTranslation} backHref="/admin/translations">
 {entry && <input type="hidden" name="id" value={entry.id} />}
 <div className="grid gap-4 sm:grid-cols-2">
 <AdminInput label="Namespace" name="namespace" required defaultValue={entry?.namespace ?? "navigation"} placeholder="navigation, homepage, etc." />
 <AdminInput label="Key" name="key" required defaultValue={entry?.key} placeholder="nav.about" />
 <AdminSelect label="Locale" name="locale" options={[{ value: "en", label: "English" }, { value: "ar", label: "Arabic" }]} defaultValue={entry?.locale ?? "en"} />
 </div>
 <AdminInput label="Translation Value" name="value" required defaultValue={entry?.value} />
 </AdminForm>
 </AdminShell>
 );
}
