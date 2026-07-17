"use client";

import { useAdmin } from "./AdminProvider";
import { cn } from "@/lib/cn";

export default function AdminToastContainer() {
 const { toasts, removeToast } = useAdmin();

 if (!toasts.length) return null;

 const colors = {
 success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
 error: "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400",
 info: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-accent",
 warning: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
 };

 return (
 <div
 className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2"
 aria-live="polite"
 aria-label="Notifications"
 >
 {toasts.map((toast) => (
 <div
 key={toast.id}
 role="alert"
 className={cn(
 "admin-toast admin-glass min-w-[280px] max-w-sm rounded-xl border p-4 shadow-lg",
 colors[toast.type],
 )}
 >
 <div className="flex items-start justify-between gap-3">
 <div>
 <p className="text-sm font-semibold">{toast.title}</p>
 {toast.message && <p className="mt-0.5 text-xs opacity-80">{toast.message}</p>}
 </div>
 <button
 type="button"
 onClick={() => removeToast(toast.id)}
 aria-label="Dismiss notification"
 className="shrink-0 opacity-60 hover:opacity-100"
 >
 ✕
 </button>
 </div>
 </div>
 ))}
 </div>
 );
}
