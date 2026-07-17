"use client";

import Link from "next/link";
import { forgotPasswordAction } from "@/lib/cms/actions/auth";
import { useFormState } from "react-dom";
import { useState } from "react";

export default function ForgotPasswordPage() {
 const [devToken, setDevToken] = useState<string | null>(null);
 const [state, action] = useFormState(
 async (_prev: { error?: string; success?: boolean; devToken?: string } | null, formData: FormData) => {
 const result = await forgotPasswordAction(formData);
 if (result?.devToken) setDevToken(result.devToken);
 return result ?? null;
 },
 null,
 );

 return (
 <div className="admin-theme flex min-h-screen items-center justify-center bg-background p-6">
 <div className="admin-glass w-full max-w-md rounded-2xl p-8 shadow-lg">
 <h1 className="text-xl font-bold text-foreground">Forgot Password</h1>
 <p className="mt-2 text-sm text-muted">Enter your email and we&apos;ll send a reset link.</p>

 {state?.success && (
 <div role="status" className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700">
 If an account exists, a reset link has been sent.
 {devToken && (
 <p className="mt-2">
 Dev reset link:{" "}
 <Link href={`/admin/reset-password?token=${devToken}`} className="font-medium underline">
 Reset Password
 </Link>
 </p>
 )}
 </div>
 )}

 {state?.error && (
 <div role="alert" className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700">
 {state.error}
 </div>
 )}

 <form action={action} className="mt-6 space-y-4">
 <div>
 <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
 <input id="email" name="email" type="email" required className="admin-input" />
 </div>
 <button type="submit" className="w-full rounded-full bg-accent py-3 text-sm font-semibold text-accent-foreground">
 Send Reset Link
 </button>
 </form>

 <Link href="/admin/login" className="mt-4 block text-center text-sm text-accent">
 Back to login
 </Link>
 </div>
 </div>
 );
}
