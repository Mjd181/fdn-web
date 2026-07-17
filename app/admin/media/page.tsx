import AdminShell from "@/components/admin/AdminShell";
import MediaLibraryClient from "@/components/admin/MediaLibraryClient";
import { AdminPageHeader } from "@/components/admin/AdminForm";
import { requirePermission, getStoreData } from "@/lib/cms/actions/auth";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
 const user = await requirePermission("media.read");
 const store = await getStoreData();

 return (
 <AdminShell user={user} title="Media Library" description="Manage images, videos, and documents">
 <AdminPageHeader title="Media Library" description={`${store.media.length} files`} />
 <MediaLibraryClient initialMedia={store.media} />
 </AdminShell>
 );
}
