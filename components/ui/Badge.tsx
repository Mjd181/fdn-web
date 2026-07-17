import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

export type BadgeProps = ComponentPropsWithoutRef<"span"> & {
 variant?: "accent" | "neutral" | "glass";
};

const variantStyles = {
 accent: "bg-accent-muted text-accent border border-accent/25",
 neutral: "bg-surface text-muted border border-border",
 glass: "bg-background text-foreground border border-border",
} as const;

export function Badge({ variant = "accent", className, children, ...props }: BadgeProps) {
 return (
 <span
 className={cn(
 "inline-flex w-fit rounded-sm px-3 py-1 text-xs font-medium uppercase tracking-[0.16em]",
 variantStyles[variant],
 className,
 )}
 {...props}
 >
 {children}
 </span>
 );
}
