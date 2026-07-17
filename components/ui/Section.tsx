import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

const variantStyles = {
 default: "bg-background",
 surface: "bg-surface",
 accent: "bg-accent-subtle",
 transparent: "bg-transparent",
 mesh: "mesh-bg",
 dark: "section-dark",
} as const;

type SectionVariant = keyof typeof variantStyles;

export type SectionProps = ComponentPropsWithoutRef<"section"> & {
 variant?: SectionVariant;
 bordered?: boolean | "top" | "bottom";
 spacing?: "default" | "compact" | "hero";
 containerSize?: "sm" | "md" | "lg" | "xl" | false;
 animate?: boolean;
 glow?: boolean;
};

export function Section({
 variant = "default",
 bordered = false,
 spacing = "default",
 containerSize = "lg",
 animate = false,
 glow = false,
 className,
 children,
 ...props
}: SectionProps) {
 const spacingStyles = {
 default: "py-section-y-sm sm:py-section-y",
 compact: "py-section-y-sm",
 hero: "py-section-y-sm sm:py-40",
 } as const;

 const borderStyles =
 bordered === true
 ? "border-y border-border"
 : bordered === "top"
 ? "border-t border-border"
 : bordered === "bottom"
 ? "border-b border-border"
 : undefined;

 return (
 <section
 className={cn(
 "relative",
 spacingStyles[spacing],
 variantStyles[variant],
 borderStyles,
 glow && "section-glow",
 animate && "animate-fade-in",
 className,
 )}
 {...props}
 >
 {containerSize ? (
 <div
 className={cn(
 "relative mx-auto w-full px-container-x",
 containerSize === "sm" && "max-w-3xl",
 containerSize === "md" && "max-w-4xl",
 containerSize === "lg" && "max-w-7xl",
 containerSize === "xl" && "max-w-[90rem]",
 )}
 >
 {children}
 </div>
 ) : (
 children
 )}
 </section>
 );
}

export type SectionHeaderProps = ComponentPropsWithoutRef<"div"> & {
 align?: "left" | "center";
 maxWidth?: "sm" | "md" | "lg" | "full";
};

const headerMaxWidth = {
 sm: "max-w-xl",
 md: "max-w-2xl",
 lg: "max-w-3xl",
 full: "max-w-none",
} as const;

export function SectionHeader({
 align = "left",
 maxWidth = "full",
 className,
 children,
 ...props
}: SectionHeaderProps) {
 return (
 <div
 className={cn(
 "mb-16 lg:mb-20",
 align === "center" && "mx-auto text-center",
 headerMaxWidth[maxWidth],
 className,
 )}
 {...props}
 >
 {children}
 </div>
 );
}

export type SectionActionsProps = ComponentPropsWithoutRef<"div">;

export function SectionActions({ className, children, ...props }: SectionActionsProps) {
 return (
 <div
 className={cn(
 "mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5",
 className,
 )}
 {...props}
 >
 {children}
 </div>
 );
}
