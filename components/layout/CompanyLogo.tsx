import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { brandAssets } from "@/config/assets";
import { cn } from "@/lib/cn";

type CompanyLogoProps = {
  className?: string;
  variant?: "header" | "footer";
  showText?: boolean;
  href?: string | null;
  englishName: string;
  arabicName: string;
  ariaLabel: string;
};

export default function CompanyLogo({
  className,
  variant = "header",
  showText = true,
  href = "/",
  englishName,
  arabicName,
  ariaLabel,
}: CompanyLogoProps) {
  const isHeader = variant === "header";
  const logoHeight = isHeader ? 56 : 56;
  const logoWidth = isHeader ? 152 : 140;

  const content = (
    <div className={cn("flex items-center gap-3.5 lg:gap-4", className)}>
      <Image
        src={isHeader ? brandAssets.logoMark : brandAssets.logoFull}
        alt=""
        width={logoWidth}
        height={logoHeight}
        priority={isHeader}
        className={cn(
          "w-auto shrink-0 object-contain",
          isHeader ? "h-11 sm:h-12 lg:h-14" : "h-14 w-auto max-w-[160px]",
        )}
      />
      {showText && (
        <div className="min-w-0 leading-tight">
          <p
            className={cn(
              "truncate font-medium tracking-wide text-foreground",
              isHeader ? "text-[11px] sm:text-xs lg:text-[13px]" : "text-sm",
            )}
          >
            {englishName}
          </p>
          <p
            className={cn(
              "truncate font-arabic text-muted",
              isHeader ? "mt-0.5 text-[10px] sm:text-[11px] lg:text-xs" : "mt-1 text-xs",
            )}
            dir="rtl"
            lang="ar"
          >
            {arabicName}
          </p>
        </div>
      )}
    </div>
  );

  if (href !== null && href !== undefined) {
    return (
      <Link href={href} aria-label={ariaLabel} className="group shrink-0">
        {content}
      </Link>
    );
  }

  return content;
}
