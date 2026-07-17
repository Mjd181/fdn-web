import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

const sizeStyles = {
 sm: "h-10 px-6 text-sm",
 md: "h-12 min-w-[168px] px-8 text-sm",
 lg: "h-14 min-w-[200px] px-10 text-sm tracking-wide",
} as const;

const variantStyles = {
 primary: "btn-premium rounded-sm font-medium uppercase tracking-[0.12em]",
 secondary: "btn-glass rounded-sm font-medium uppercase tracking-[0.12em]",
 ghost: "bg-transparent text-muted hover:text-foreground font-medium",
 outline: "rounded-sm border border-border bg-transparent text-foreground hover:border-primary font-medium",
} as const;

type ButtonSize = keyof typeof sizeStyles;
type ButtonVariant = keyof typeof variantStyles;

type ButtonBaseProps = {
 variant?: ButtonVariant;
 size?: ButtonSize;
 className?: string;
};

type ButtonAsButton = ButtonBaseProps &
 ComponentPropsWithoutRef<"button"> & { href?: undefined };

type ButtonAsLink = ButtonBaseProps &
 Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
 variant = "primary",
 size = "md",
 className,
 ...props
}: ButtonProps) {
 const styles = cn(
 "inline-flex items-center justify-center transition-all duration-normal disabled:pointer-events-none disabled:opacity-50",
 sizeStyles[size],
 variantStyles[variant],
 className,
 );

 if ("href" in props && props.href) {
 const { href, ...anchorProps } = props;
 return <a href={href} className={styles} {...anchorProps} />;
 }

 const { type = "button", ...buttonProps } = props as ButtonAsButton;
 return <button type={type} className={styles} {...buttonProps} />;
}

export function buttonStyles({
 variant = "primary",
 size = "md",
 className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
 return cn(
 "inline-flex items-center justify-center transition-all duration-normal",
 sizeStyles[size],
 variantStyles[variant],
 className,
 );
}
