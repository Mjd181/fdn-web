import type { Locale } from "@/i18n/routing";
import { redirect } from "next/navigation";

type Props = { params: Promise<{ locale: Locale }> };

/** The company is new; retain this route only to redirect older shared links. */
export default async function HistoryPage({ params }: Props) {
  const { locale } = await params;
  redirect(`/${locale}/about`);
}
