"use client";

import { useRef, useState } from "react";
import { uploadMedia } from "@/lib/cms/actions/content";
import { useAdmin } from "@/components/admin/AdminProvider";

type MediaItem = {
 id: string;
 name: string;
 type: string;
 url: string;
 folder: string;
 size: number;
 mimeType: string;
 createdAt: string;
};

export default function MediaLibraryClient({ initialMedia }: { initialMedia: MediaItem[] }) {
 const [media] = useState(initialMedia);
 const [folder, setFolder] = useState("all");
 const [search, setSearch] = useState("");
 const [dragging, setDragging] = useState(false);
 const inputRef = useRef<HTMLInputElement>(null);
 const { addToast } = useAdmin();

 const folders = ["all", ...new Set(media.map((m) => m.folder))];
 const filtered = media.filter((m) => {
 const matchFolder = folder === "all" || m.folder === folder;
 const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase());
 return matchFolder && matchSearch;
 });

 const handleUpload = async (files: FileList | null) => {
 if (!files?.length) return;
 for (const file of Array.from(files)) {
 const fd = new FormData();
 fd.append("file", file);
 fd.append("folder", folder === "all" ? "uploads" : folder);
 const result = await uploadMedia(fd);
 if (result?.success) {
 addToast({ type: "success", title: "Uploaded", message: file.name });
 }
 }
 window.location.reload();
 };

 const formatSize = (bytes: number) => {
 if (bytes < 1024) return `${bytes} B`;
 if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
 return `${(bytes / 1048576).toFixed(1)} MB`;
 };

 return (
 <div>
 <div className="mb-6 flex flex-wrap items-center gap-4">
 <input
 type="search"
 placeholder="Search media..."
 value={search}
 onChange={(e) => setSearch(e.target.value)}
 className="admin-input max-w-xs"
 aria-label="Search media"
 />
 <select value={folder} onChange={(e) => setFolder(e.target.value)} className="admin-input max-w-[160px]" aria-label="Filter by folder">
 {folders.map((f) => <option key={f} value={f}>{f === "all" ? "All Folders" : f}</option>)}
 </select>
 <button type="button" onClick={() => inputRef.current?.click()} className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground">
 Upload Files
 </button>
 <input ref={inputRef} type="file" multiple className="hidden" onChange={(e) => handleUpload(e.target.files)} />
 </div>

 <div
 onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
 onDragLeave={() => setDragging(false)}
 onDrop={(e) => { e.preventDefault(); setDragging(false); handleUpload(e.dataTransfer.files); }}
 className={`mb-6 rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${dragging ? "border-accent bg-accent/5" : "border-border"}`}
 >
 <p className="text-sm text-muted">Drag & drop files here, or click Upload Files</p>
 <p className="mt-1 text-xs text-muted">Images, videos, and documents supported</p>
 </div>

 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
 {filtered.map((item) => (
 <div key={item.id} className="admin-card overflow-hidden">
 {item.type === "image" ? (
 // eslint-disable-next-line @next/next/no-img-element
 <img src={item.url} alt={item.name} className="aspect-video w-full object-cover" loading="lazy" />
 ) : (
 <div className="flex aspect-video items-center justify-center bg-surface text-3xl">
 {item.type === "video" ? "▶" : "📄"}
 </div>
 )}
 <div className="p-3">
 <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
 <p className="text-xs text-muted">{item.folder} · {formatSize(item.size)}</p>
 </div>
 </div>
 ))}
 </div>
 </div>
 );
}
