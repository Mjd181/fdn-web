import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

export type ContainerProps = ComponentPropsWithoutRef<"div"> & {
 size?: "sm" | "md" | "lg" | "xl";
};

const sizeStyles = {
 sm: "max-w-3xl",
 md: "max-w-4xl",
 lg: "max-w-7xl",
 xl: "max-w-7xl",
} as const;

export function Container({
 size = "lg",
 className,
 children,
 ...props
}: ContainerProps) {
 return (
 <div
 className={cn("mx-auto w-full px-container-x", sizeStyles[size], className)}
 {...props}
 >
 {children}
 </div>
 );
}
