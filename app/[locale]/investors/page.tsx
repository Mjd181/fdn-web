import type { Locale } from "@/i18n/routing";
import { redirect } from "next/navigation";

type Props = { params: Promise<{ locale: Locale }> };

/** Investor material is not published while FDN is building its public record. */
export default async function InvestorsPage({ params }: Props) {
  const { locale } = await params;
  redirect(`/${locale}/contact`);
}
