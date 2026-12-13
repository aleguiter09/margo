import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Button } from "@/ui/button";
import { StickySectionRule } from "./StickySectionRule";

export async function FinalCtaSection() {
  const t = await getTranslations("landing");

  return (
    <section className="bg-background">
      <StickySectionRule />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-12 sm:flex-row sm:justify-between sm:px-6">
        <h2 className="font-display text-center text-2xl font-semibold tracking-tight text-foreground sm:text-left sm:text-3xl">
          {t("finalCta.title")}
        </h2>
        <Button size="lg" asChild>
          <Link href="/register">{t("finalCta.button")}</Link>
        </Button>
      </div>
    </section>
  );
}
