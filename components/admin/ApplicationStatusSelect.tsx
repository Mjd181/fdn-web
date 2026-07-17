"use client";

import { updateApplicationStatus } from "@/lib/cms/actions/content";
import type { InterviewStatus } from "@/lib/cms/types";
import { useAdmin } from "@/components/admin/AdminProvider";

const statuses: InterviewStatus[] = ["new", "reviewing", "interview", "offer", "rejected", "hired"];

export default function ApplicationStatusSelect({ id, status }: { id: string; status: InterviewStatus }) {
 const { addToast } = useAdmin();

 return (
 <select
 value={status}
 onChange={async (e) => {
 await updateApplicationStatus(id, e.target.value as InterviewStatus);
 addToast({ type: "success", title: "Status updated" });
 }}
 className="rounded-lg border border-border bg-surface px-2 py-1 text-xs capitalize"
 aria-label="Interview status"
 >
 {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
 </select>
 );
}
