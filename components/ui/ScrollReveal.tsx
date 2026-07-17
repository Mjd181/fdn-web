"use client";

import { cn } from "@/lib/cn";
import {
 defaultTransition,
 fadeUp,
 viewportOnce,
} from "@/lib/motion";
import {
 motion,
 useReducedMotion,
 type HTMLMotionProps,
} from "framer-motion";
import type { ReactNode } from "react";

type ScrollRevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
 children: ReactNode;
 delay?: number;
 direction?: "up" | "left" | "right" | "scale";
};

const directionVariants = {
 up: fadeUp,
 left: { hidden: { opacity: 1, x: -24 }, visible: { opacity: 1, x: 0 } },
 right: { hidden: { opacity: 1, x: 24 }, visible: { opacity: 1, x: 0 } },
 scale: { hidden: { opacity: 1, scale: 0.97 }, visible: { opacity: 1, scale: 1 } },
};

export function ScrollReveal({
 children,
 className,
 delay = 0,
 direction = "up",
 ...props
}: ScrollRevealProps) {
 const prefersReducedMotion = useReducedMotion();

 if (prefersReducedMotion) {
 return <div className={className}>{children}</div>;
 }

 return (
 <motion.div
 initial="hidden"
 whileInView="visible"
 viewport={viewportOnce}
 variants={directionVariants[direction]}
 transition={{ ...defaultTransition, delay }}
 className={className}
 {...props}
 >
 {children}
 </motion.div>
 );
}

type StaggerRevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
 children: ReactNode;
 stagger?: number;
};

export function StaggerReveal({
 children,
 className,
 stagger = 0.1,
 ...props
}: StaggerRevealProps) {
 const prefersReducedMotion = useReducedMotion();

 if (prefersReducedMotion) {
 return <div className={className}>{children}</div>;
 }

 return (
 <motion.div
 initial="hidden"
 whileInView="visible"
 viewport={viewportOnce}
 variants={{
 hidden: {},
 visible: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
 }}
 className={className}
 {...props}
 >
 {children}
 </motion.div>
 );
}

type StaggerItemProps = Omit<HTMLMotionProps<"div">, "children"> & {
 children: ReactNode;
};

export function StaggerItem({
 children,
 className,
 ...props
}: StaggerItemProps) {
 const prefersReducedMotion = useReducedMotion();

 if (prefersReducedMotion) {
 return <div className={className}>{children}</div>;
 }

 return (
 <motion.div
 variants={fadeUp}
 transition={defaultTransition}
 className={className}
 {...props}
 >
 {children}
 </motion.div>
 );
}

export function ParallaxImage({
 children,
 className,
 offset = 40,
}: {
 children: ReactNode;
 className?: string;
 offset?: number;
}) {
 const prefersReducedMotion = useReducedMotion();

 if (prefersReducedMotion) {
 return <div className={cn("relative overflow-hidden", className)}>{children}</div>;
 }

 return (
 <motion.div
 className={cn("relative overflow-hidden", className)}
 initial={{ y: offset }}
 whileInView={{ y: 0 }}
 viewport={viewportOnce}
 transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
 >
 {children}
 </motion.div>
 );
}
