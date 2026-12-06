import { notFound } from "next/navigation";
import { isLocale } from "@/features/portfolio/locale";
import { Portfolio } from "@/features/portfolio/view";

export default async function LocalizedPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <Portfolio locale={locale} />;
}
