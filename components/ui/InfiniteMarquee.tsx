"use client";

import { cn } from "@/lib/cn";
import { useReducedMotion } from "framer-motion";

type InfiniteMarqueeProps = {
 children: React.ReactNode;
 className?: string;
 speed?: number;
 direction?: "left" | "right";
 ariaLabel?: string;
};

export function InfiniteMarquee({
 children,
 className,
 speed = 40,
 direction = "left",
 ariaLabel = "Scrolling content",
}: InfiniteMarqueeProps) {
 const prefersReducedMotion = useReducedMotion();
 const animationName = direction === "left" ? "marquee-left" : "marquee-right";

 return (
 <div
 className={cn("relative overflow-hidden", className)}
 role="region"
 aria-label={ariaLabel}
 >
 <div
 className={cn(
 "flex w-max gap-8",
 !prefersReducedMotion && "animate-[var(--marquee-animation)]",
 )}
 style={
 {
 "--marquee-duration": `${speed}s`,
 "--marquee-animation": `${animationName} var(--marquee-duration) linear infinite`,
 } as React.CSSProperties
 }
 >
 {children}
 {children}
 </div>
 </div>
 );
}

export function MarqueeItem({
 children,
 className,
}: {
 children: React.ReactNode;
 className?: string;
}) {
 return (
 <div
 className={cn(
 "flex shrink-0 items-center justify-center rounded-xl border border-border/60 bg-surface-elevated/80 px-8 py-5 backdrop-blur-sm",
 className,
 )}
 >
 {children}
 </div>
 );
}
