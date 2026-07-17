"use client";

import { cn } from "@/lib/cn";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type ImageLightboxProps = {
 images: { src: string; alt: string }[];
 currentIndex: number;
 isOpen: boolean;
 onClose: () => void;
 onNavigate: (index: number) => void;
};

export default function ImageLightbox({
 images,
 currentIndex,
 isOpen,
 onClose,
 onNavigate,
}: ImageLightboxProps) {
 const prefersReducedMotion = useReducedMotion();

 const handleKeyDown = useCallback(
 (e: KeyboardEvent) => {
 if (!isOpen) return;
 if (e.key === "Escape") onClose();
 if (e.key === "ArrowLeft") onNavigate(Math.max(0, currentIndex - 1));
 if (e.key === "ArrowRight")
 onNavigate(Math.min(images.length - 1, currentIndex + 1));
 },
 [isOpen, onClose, onNavigate, currentIndex, images.length],
 );

 useEffect(() => {
 document.addEventListener("keydown", handleKeyDown);
 if (isOpen) document.body.style.overflow = "hidden";
 return () => {
 document.removeEventListener("keydown", handleKeyDown);
 document.body.style.overflow = "";
 };
 }, [handleKeyDown, isOpen]);

 if (!isOpen || !images[currentIndex]) return null;

 const current = images[currentIndex];

 return (
 <AnimatePresence>
 {isOpen && (
 <motion.div
 initial={prefersReducedMotion ? false : { opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
 role="dialog"
 aria-modal="true"
 aria-label="Image gallery lightbox"
 onClick={onClose}
 >
 <button
 type="button"
 onClick={onClose}
 className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
 aria-label="Close lightbox"
 >
 ✕
 </button>

 {currentIndex > 0 && (
 <button
 type="button"
 onClick={(e) => {
 e.stopPropagation();
 onNavigate(currentIndex - 1);
 }}
 className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
 aria-label="Previous image"
 >
 ‹
 </button>
 )}

 {currentIndex < images.length - 1 && (
 <button
 type="button"
 onClick={(e) => {
 e.stopPropagation();
 onNavigate(currentIndex + 1);
 }}
 className="absolute right-16 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
 aria-label="Next image"
 >
 ›
 </button>
 )}

 <motion.div
 key={currentIndex}
 initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.95 }}
 transition={{ duration: 0.3 }}
 className="relative h-[80vh] w-[90vw] max-w-7xl"
 onClick={(e) => e.stopPropagation()}
 >
 <Image
 src={current.src}
 alt={current.alt}
 fill
 className="object-contain"
 sizes="90vw"
 priority
 />
 </motion.div>

 <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/60">
 {currentIndex + 1} / {images.length}
 </p>
 </motion.div>
 )}
 </AnimatePresence>
 );
}

export function GalleryGrid({
 images,
 title,
 className,
}: {
 images: string[];
 title: string;
 className?: string;
}) {
 const prefersReducedMotion = useReducedMotion();
 const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

 const lightboxImages = images.map((src, i) => ({
 src,
 alt: `${title} — image ${i + 1}`,
 }));

 return (
 <>
 <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
 {images.map((src, index) => (
 <motion.button
 key={src}
 type="button"
 whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
 transition={{ duration: 0.3 }}
 onClick={() => setLightboxIndex(index)}
 className="group relative aspect-[4/3] overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
 aria-label={`View ${title} image ${index + 1}`}
 >
 <Image
 src={src}
 alt={`${title} — image ${index + 1}`}
 fill
 className="object-cover transition-transform duration-700 group-hover:scale-105"
 sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
 loading="lazy"
 />
 <div
 aria-hidden
 className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20"
 />
 </motion.button>
 ))}
 </div>

 <ImageLightbox
 images={lightboxImages}
 currentIndex={lightboxIndex ?? 0}
 isOpen={lightboxIndex !== null}
 onClose={() => setLightboxIndex(null)}
 onNavigate={setLightboxIndex}
 />
 </>
 );
}
