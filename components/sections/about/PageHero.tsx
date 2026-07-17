"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DisplayHeading, Eyebrow, Lead } from "@/components/ui/Typography";
import { defaultTransition, fadeUp } from "@/lib/motion";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import type { ReactNode } from "react";
import { useRef } from "react";

type PageHeroProps = {
 eyebrow: string;
 title: string;
 description?: string;
 image: string;
 imageAlt: string;
 children?: ReactNode;
 fullHeight?: boolean;
};

export default function PageHero({
 eyebrow,
 title,
 description,
 image,
 imageAlt,
 children,
 fullHeight = false,
}: PageHeroProps) {
 const ref = useRef<HTMLElement>(null);
 const prefersReducedMotion = useReducedMotion();
 const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
 const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

 return (
 <section
 ref={ref}
 aria-labelledby="page-hero-heading"
 className={`relative overflow-hidden bg-background ${fullHeight ? "min-h-[85vh]" : "min-h-[60vh]"} flex items-end`}
 >
 <motion.div
 className="absolute inset-0"
 style={prefersReducedMotion ? undefined : { y: imageY }}
 >
 <Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="100vw" />
 </motion.div>

 <div aria-hidden className="hero-overlay absolute inset-0" />

 <div className="relative z-10 mx-auto w-full max-w-7xl px-container-x pb-20 pt-36 sm:pb-28 sm:pt-44">
 <ScrollReveal>
 <Eyebrow>{eyebrow}</Eyebrow>
 <span aria-hidden className="accent-line" />
 <DisplayHeading id="page-hero-heading" className="mt-8 max-w-4xl">
 {title}
 </DisplayHeading>
 {description && (
 <Lead className="mt-8 max-w-2xl">{description}</Lead>
 )}
 {children && (
 <motion.div
 initial={prefersReducedMotion ? false : "hidden"}
 animate="visible"
 variants={fadeUp}
 transition={{ ...defaultTransition, delay: 0.35 }}
 className="mt-12"
 >
 {children}
 </motion.div>
 )}
 </ScrollReveal>
 </div>
 </section>
 );
}
