import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

const variantStyles = {
 default: "premium-card",
 elevated: "premium-card shadow-lg",
 interactive: "premium-card hover:-translate-y-1",
 inset: "glass-panel",
 glass: "glass-panel",
} as const;

const paddingStyles = {
 sm: "p-5",
 md: "p-7",
 lg: "p-9",
} as const;

type CardVariant = keyof typeof variantStyles;
type CardPadding = keyof typeof paddingStyles;

export type CardProps = ComponentPropsWithoutRef<"div"> & {
 variant?: CardVariant;
 padding?: CardPadding;
};

export function Card({
 variant = "default",
 padding = "md",
 className,
 children,
 ...props
}: CardProps) {
 return (
 <div
 className={cn(
 "rounded-2xl",
 variantStyles[variant],
 paddingStyles[padding],
 className,
 )}
 {...props}
 >
 {children}
 </div>
 );
}

export type CardGridProps = ComponentPropsWithoutRef<"ul"> & {
 columns?: 1 | 2 | 3 | 4;
};

const columnStyles = {
 1: "grid-cols-1",
 2: "sm:grid-cols-2",
 3: "sm:grid-cols-2 lg:grid-cols-3",
 4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

export function CardGrid({
 columns = 2,
 className,
 children,
 ...props
}: CardGridProps) {
 return (
 <ul className={cn("grid gap-8", columnStyles[columns], className)} {...props}>
 {children}
 </ul>
 );
}
