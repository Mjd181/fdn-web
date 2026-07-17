"use client";

import { useFormState, useFormStatus } from "react-dom";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function AdminInput({
 label,
 name,
 type = "text",
 required,
 defaultValue,
 placeholder,
 className,
}: {
 label: string;
 name: string;
 type?: string;
 required?: boolean;
 defaultValue?: string;
 placeholder?: string;
 className?: string;
}) {
 const id = `field-${name}`;
 return (
 <div className={className}>
 <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
 {label}{required && " *"}
 </label>
 <input
 id={id}
 name={name}
 type={type}
 required={required}
 defaultValue={defaultValue}
 placeholder={placeholder}
 className="admin-input"
 />
 </div>
 );
}

export function AdminTextarea({
 label,
 name,
 required,
 defaultValue,
 rows = 4,
 className,
}: {
 label: string;
 name: string;
 required?: boolean;
 defaultValue?: string;
 rows?: number;
 className?: string;
}) {
 const id = `field-${name}`;
 return (
 <div className={className}>
 <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
 {label}{required && " *"}
 </label>
 <textarea
 id={id}
 name={name}
 required={required}
 defaultValue={defaultValue}
 rows={rows}
 className="admin-input h-auto py-3"
 />
 </div>
 );
}

export function AdminSelect({
 label,
 name,
 options,
 defaultValue,
 required,
}: {
 label: string;
 name: string;
 options: { value: string; label: string }[];
 defaultValue?: string;
 required?: boolean;
}) {
 const id = `field-${name}`;
 return (
 <div>
 <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
 {label}{required && " *"}
 </label>
 <select id={id} name={name} required={required} defaultValue={defaultValue} className="admin-input">
 {options.map((o) => (
 <option key={o.value} value={o.value}>{o.label}</option>
 ))}
 </select>
 </div>
 );
}

function SubmitButton({ label }: { label: string }) {
 const { pending } = useFormStatus();
 return (
 <button
 type="submit"
 disabled={pending}
 className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-50"
 >
 {pending ? "Saving..." : label}
 </button>
 );
}

export function AdminForm({
 action,
 children,
 submitLabel = "Save",
 backHref,
}: {
 action: (formData: FormData) => Promise<{ error?: string; success?: boolean } | void>;
 children: React.ReactNode;
 submitLabel?: string;
 backHref?: string;
}) {
 const [state, formAction] = useFormState(
 async (_prev: { error?: string; success?: boolean } | null, formData: FormData) => {
 const result = await action(formData);
 return result ?? null;
 },
 null,
 );

 return (
 <form action={formAction} className="admin-card space-y-4 p-6">
 {state?.error && (
 <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-400">
 {state.error}
 </div>
 )}
 {state?.success && (
 <div role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400">
 Saved successfully
 </div>
 )}
 {children}
 <div className="flex items-center gap-3 border-t border-border pt-4">
 <SubmitButton label={submitLabel} />
 {backHref && (
 <Link href={backHref} className="text-sm font-medium text-muted hover:text-foreground">
 Cancel
 </Link>
 )}
 </div>
 </form>
 );
}

export function AdminPageHeader({
 title,
 description,
 action,
}: {
 title: string;
 description?: string;
 action?: React.ReactNode;
}) {
 return (
 <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
 <div>
 <h2 className="text-lg font-bold text-foreground">{title}</h2>
 {description && <p className="text-sm text-muted">{description}</p>}
 </div>
 {action}
 </div>
 );
}

export function AdminCreateButton({ href, label }: { href: string; label: string }) {
 return (
 <Link
 href={href}
 className={cn(
 "inline-flex items-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90",
 )}
 >
 + {label}
 </Link>
 );
}
