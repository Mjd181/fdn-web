import type { Locale } from "@/i18n/routing";

/** Blocking inline script so Arabic/RTL fonts apply before first paint. */
export default function LocaleBootScript({ locale }: { locale: Locale }) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){var r=document.documentElement;r.lang=${JSON.stringify(locale)};r.dir=${JSON.stringify(dir)};var b=document.body;if(!b)return;b.classList.toggle("font-arabic",${locale === "ar"});b.classList.toggle("font-inter",${locale !== "ar"});})();`,
      }}
    />
  );
}
