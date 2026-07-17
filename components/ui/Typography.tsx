import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

export type EyebrowProps = ComponentPropsWithoutRef<"p">;

export function Eyebrow({ className, children, ...props }: EyebrowProps) {
 return (
 <p
 className={cn(
 "mb-4 text-eyebrow uppercase tracking-[0.22em] text-accent",
 className,
 )}
 {...props}
 >
 {children}
 </p>
 );
}

export type DisplayHeadingProps = ComponentPropsWithoutRef<"h1">;

export function DisplayHeading({ className, children, ...props }: DisplayHeadingProps) {
 return (
 <h1
 className={cn(
 "display-heading text-4xl text-foreground sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.05]",
 className,
 )}
 {...props}
 >
 {children}
 </h1>
 );
}

export type SectionHeadingProps = ComponentPropsWithoutRef<"h2">;

export function SectionHeading({ className, children, ...props }: SectionHeadingProps) {
 return (
 <h2
 className={cn(
 "display-heading text-3xl text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.08]",
 className,
 )}
 {...props}
 >
 {children}
 </h2>
 );
}

export type SubheadingProps = ComponentPropsWithoutRef<"h3">;

export function Subheading({ className, children, ...props }: SubheadingProps) {
 return (
 <h3
 className={cn("text-xl font-semibold tracking-tight text-foreground lg:text-2xl", className)}
 {...props}
 >
 {children}
 </h3>
 );
}

export type CardTitleProps = ComponentPropsWithoutRef<"h3">;

export function CardTitle({ className, children, ...props }: CardTitleProps) {
 return (
 <h3
 className={cn("text-lg font-semibold tracking-tight text-foreground", className)}
 {...props}
 >
 {children}
 </h3>
 );
}

export type LeadProps = ComponentPropsWithoutRef<"p">;

export function Lead({ className, children, ...props }: LeadProps) {
 return (
 <p
 className={cn("text-body-lg font-normal leading-[1.85] text-muted-foreground", className)}
 {...props}
 >
 {children}
 </p>
 );
}

export type BodyTextProps = ComponentPropsWithoutRef<"p">;

export function BodyText({ className, children, ...props }: BodyTextProps) {
 return (
 <p
 className={cn("text-body-sm leading-relaxed text-muted", className)}
 {...props}
 >
 {children}
 </p>
 );
}

export type StatValueProps = ComponentPropsWithoutRef<"dt">;

export function StatValue({ className, children, ...props }: StatValueProps) {
 return (
 <dt
 className={cn(
 "text-4xl font-medium tracking-tight text-foreground sm:text-5xl",
 className,
 )}
 {...props}
 >
 {children}
 </dt>
 );
}

export type StatLabelProps = ComponentPropsWithoutRef<"dd">;

export function StatLabel({ className, children, ...props }: StatLabelProps) {
 return (
 <dd
 className={cn("mt-3 text-body-sm leading-relaxed text-muted", className)}
 {...props}
 >
 {children}
 </dd>
 );
}
