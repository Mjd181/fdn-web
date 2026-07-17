import Link from "next/link";
import { cn } from "@/lib/cn";

type Column<T> = {
 key: keyof T | string;
 label: string;
 render?: (item: T) => React.ReactNode;
 className?: string;
};

type AdminTableProps<T extends { id: string }> = {
 columns: Column<T>[];
 data: T[];
 editHref?: (item: T) => string;
 emptyMessage?: string;
};

export default function AdminTable<T extends { id: string }>({
 columns,
 data,
 editHref,
 emptyMessage = "No items found",
}: AdminTableProps<T>) {
 if (!data.length) {
 return (
 <div className="admin-card p-12 text-center text-sm text-muted">{emptyMessage}</div>
 );
 }

 return (
 <div className="admin-card overflow-hidden">
 <div className="overflow-x-auto">
 <table className="admin-table w-full text-left text-sm">
 <thead>
 <tr className="border-b border-border bg-surface">
 {columns.map((col) => (
 <th key={String(col.key)} className={cn("px-4 py-3", col.className)}>
 {col.label}
 </th>
 ))}
 {editHref && <th className="px-4 py-3"><span className="sr-only">Actions</span></th>}
 </tr>
 </thead>
 <tbody>
 {data.map((item) => (
 <tr key={item.id} className="border-b border-border last:border-0 hover:bg-surface/50">
 {columns.map((col) => (
 <td key={String(col.key)} className={cn("px-4 py-3 text-foreground", col.className)}>
 {col.render
 ? col.render(item)
 : String((item as Record<string, unknown>)[col.key as string] ?? "")}
 </td>
 ))}
 {editHref && (
 <td className="px-4 py-3">
 <Link
 href={editHref(item)}
 className="text-sm font-medium text-accent hover:text-accent/80"
 >
 Edit
 </Link>
 </td>
 )}
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </div>
 );
}

export function StatusBadge({ status }: { status: string }) {
 const colors: Record<string, string> = {
 published: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
 draft: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
 archived: "bg-stone-500/10 text-stone-600 dark:text-stone-400",
 new: "bg-blue-500/10 text-blue-700 dark:text-accent",
 read: "bg-stone-500/10 text-stone-600",
 reviewing: "bg-purple-500/10 text-purple-700",
 interview: "bg-indigo-500/10 text-indigo-700",
 offer: "bg-emerald-500/10 text-emerald-700",
 rejected: "bg-red-500/10 text-red-700",
 hired: "bg-teal-500/10 text-teal-700",
 };
 return (
 <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", colors[status] ?? "bg-surface text-muted")}>
 {status}
 </span>
 );
}
