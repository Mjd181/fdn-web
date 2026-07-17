"use client";

import { defaultTransition } from "@/lib/motion";
import {
 animate,
 motion,
 useInView,
 useMotionValue,
 useReducedMotion,
 useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

type AnimatedCounterProps = {
 value: number;
 suffix?: string;
 prefix?: string;
 className?: string;
 duration?: number;
};

export function AnimatedCounter({
 value,
 suffix = "",
 prefix = "",
 className,
 duration = 2,
}: AnimatedCounterProps) {
 const ref = useRef<HTMLSpanElement>(null);
 const isInView = useInView(ref, { once: true, amount: 0.5 });
 const prefersReducedMotion = useReducedMotion();
 const count = useMotionValue(0);
 const display = useTransform(count, (latest) =>
 `${prefix}${Math.round(latest).toLocaleString()}${suffix}`,
 );

 useEffect(() => {
 if (!isInView) return;

 const controls = animate(count, value, {
 duration: prefersReducedMotion ? 0 : duration,
 ease: [0.16, 1, 0.3, 1],
 });

 return () => controls.stop();
 }, [isInView, count, value, duration, prefersReducedMotion]);

 return (
 <motion.span
 ref={ref}
 className={className}
 initial={{ opacity: 0, y: 16 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={defaultTransition}
 >
 {prefersReducedMotion ? (
 <>
 {prefix}
 {value.toLocaleString()}
 {suffix}
 </>
 ) : (
 <motion.span>{display}</motion.span>
 )}
 </motion.span>
 );
}
