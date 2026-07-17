import { Link as IntlLink } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

const sizeStyles = {
  sm: "h-10 px-6 text-sm",
  md: "h-12 min-w-[168px] px-8 text-sm",
  lg: "h-14 min-w-[200px] px-10 text-sm tracking-wide",
} as const;

const variantStyles = {
  primary: "btn-premium rounded-lg font-medium uppercase tracking-[0.12em]",
  secondary: "btn-glass rounded-lg font-medium uppercase tracking-[0.12em]",
  ghost: "bg-transparent text-muted hover:text-foreground font-medium",
  outline: "rounded-lg border border-border bg-transparent text-foreground hover:border-foreground/30 font-medium",
} as const;

type ButtonLinkSize = keyof typeof sizeStyles;
type ButtonLinkVariant = keyof typeof variantStyles;

export type ButtonLinkProps = {
  href: string;
  variant?: ButtonLinkVariant;
  size?: ButtonLinkSize;
  className?: string;
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className">;

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  external = false,
  children,
  ...props
}: ButtonLinkProps) {
  const styles = cn(
    "inline-flex items-center justify-center transition-all duration-normal hover:-translate-y-px active:translate-y-0",
    sizeStyles[size],
    variantStyles[variant],
    className,
  );

  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={styles} {...props}>
        {children}
      </a>
    );
  }

  return (
    <IntlLink href={href} className={styles} {...props}>
      {children}
    </IntlLink>
  );
}
