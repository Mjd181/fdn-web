"use client";

import { exportFormsCSV } from "@/lib/cms/actions/auth";
import { useAdmin } from "@/components/admin/AdminProvider";

export function ExportFormsButton({ type }: { type?: string }) {
 const { addToast } = useAdmin();

 const handleExport = async () => {
 const csv = await exportFormsCSV(type);
 const blob = new Blob([csv], { type: "text/csv" });
 const url = URL.createObjectURL(blob);
 const a = document.createElement("a");
 a.href = url;
 a.download = `fdn-forms${type ? `-${type}` : ""}-${Date.now()}.csv`;
 a.click();
 URL.revokeObjectURL(url);
 addToast({ type: "success", title: "Export complete", message: "CSV downloaded" });
 };

 return (
 <button type="button" onClick={handleExport} className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface">
 Export CSV
 </button>
 );
}
