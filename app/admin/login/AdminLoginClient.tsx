"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { loginAction } from "@/lib/cms/actions/auth";
import { useFormState } from "react-dom";

export default function AdminLoginClient() {
 const [state, action] = useFormState(
 async (_prev: { error?: string } | null, formData: FormData) => {
 const result = await loginAction(formData);
 return result ?? null;
 },
 null,
 );
 const searchParams = useSearchParams();
 const reset = searchParams.get("reset");

 return (
 <div className="admin-theme flex min-h-screen items-center justify-center bg-background p-6">
 <div className="admin-glass w-full max-w-md rounded-2xl p-8 shadow-lg">
 <div className="mb-8 text-center">
 <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-xl font-bold text-accent-foreground">
 F
 </div>
 <h1 className="text-2xl font-bold text-foreground">FDN CMS</h1>
 <p className="mt-1 text-sm text-muted">Enterprise Administration Portal</p>
 </div>

 {reset && (
 <div role="status" className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700">
 Password reset successful. Please sign in.
 </div>
 )}

 {state?.error && (
 <div role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700">
 {state.error}
 </div>
 )}

 <form action={action} className="space-y-4">
 <div>
 <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
 <input id="email" name="email" type="email" required autoComplete="email" className="admin-input" placeholder="admin@fdn.org" />
 </div>
 <div>
 <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">Password</label>
 <input id="password" name="password" type="password" required autoComplete="current-password" className="admin-input" />
 </div>
 <button type="submit" className="w-full rounded-full bg-accent py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90">
 Sign In
 </button>
 </form>

 <div className="mt-6 text-center">
 <Link href="/admin/forgot-password" className="text-sm text-accent hover:text-accent/80">
 Forgot password?
 </Link>
 </div>

 <p className="mt-8 text-center text-xs text-muted">
 Demo: admin@fdn.org / Admin@12345
 </p>
 </div>
 </div>
 );
}
