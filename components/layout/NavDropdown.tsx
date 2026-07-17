"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export type NavDropdownItem = {
  href: string;
  label: string;
  description?: string;
};

type NavDropdownProps = {
  label: string;
  items: NavDropdownItem[];
  isActive?: boolean;
  menuKey: string;
};

export default function NavDropdown({ label, items, isActive, menuKey }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <li
      key={menuKey}
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors duration-300",
          isActive || open ? "text-foreground" : "text-muted hover:text-foreground",
        )}
      >
        {label}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden
          className={cn("transition-transform duration-300", open && "rotate-180")}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2 overflow-hidden rounded-xl border border-border/80 bg-background/95 shadow-lg backdrop-blur-xl"
          >
            <ul className="p-2" role="list">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-4 py-3 transition-colors hover:bg-surface"
                    onClick={() => setOpen(false)}
                  >
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                    {item.description && (
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                        {item.description}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
