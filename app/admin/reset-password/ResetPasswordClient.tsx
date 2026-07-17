"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { resetPasswordAction } from "@/lib/cms/actions/auth";
import { useFormState } from "react-dom";
import { useEffect } from "react";

export default function ResetPasswordClient() {
 const searchParams = useSearchParams();
 const router = useRouter();
 const token = searchParams.get("token") ?? "";

 const [state, action] = useFormState(
 async (_prev: { error?: string; success?: boolean } | null, formData: FormData) => {
 return (await resetPasswordAction(formData)) ?? null;
 },
 null,
 );

 useEffect(() => {
 if (state?.success) router.push("/admin/login?reset=1");
 }, [state?.success, router]);

 return (
 <div className="admin-theme flex min-h-screen items-center justify-center bg-background p-6">
 <div className="admin-glass w-full max-w-md rounded-2xl p-8 shadow-lg">
 <h1 className="text-xl font-bold text-foreground">Reset Password</h1>
 <p className="mt-2 text-sm text-muted">Enter your new password below.</p>

 {state?.error && (
 <div role="alert" className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700">
 {state.error}
 </div>
 )}

 <form action={action} className="mt-6 space-y-4">
 <input type="hidden" name="token" value={token} />
 <div>
 <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">New Password</label>
 <input id="password" name="password" type="password" required minLength={8} className="admin-input" />
 </div>
 <div>
 <label htmlFor="confirm" className="mb-1.5 block text-sm font-medium text-foreground">Confirm Password</label>
 <input id="confirm" name="confirm" type="password" required minLength={8} className="admin-input" />
 </div>
 <button type="submit" className="w-full rounded-full bg-accent py-3 text-sm font-semibold text-accent-foreground">
 Reset Password
 </button>
 </form>

 <Link href="/admin/login" className="mt-4 block text-center text-sm text-accent">
 Back to login
 </Link>
 </div>
 </div>
 );
}
