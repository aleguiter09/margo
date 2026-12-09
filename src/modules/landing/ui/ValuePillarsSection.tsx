import Image from "next/image";
import { getTranslations } from "next-intl/server";

export async function ValuePillarsSection() {
  const t = await getTranslations("landing.value");

  return (
    <section
      id={t("id")}
      className="scroll-mt-20 border-t border-border/70 bg-background"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("subtitle")}
          </p>
        </div>

        <figure className="mt-10">
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-5">
            <Image
              src="/landing/hero-dashboard.png"
              alt={t("flow.primaryAlt")}
              width={1265}
              height={580}
              className="h-auto w-full rounded-lg border border-border/70 bg-background shadow-xs"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <Image
                src="/landing/showcase-movements.png"
                alt={t("flow.movementsAlt")}
                width={372}
                height={383}
                className="h-auto w-full rounded-lg border border-border/70 bg-background shadow-xs"
              />
              <Image
                src="/landing/showcase-analytics.png"
                alt={t("flow.analyticsAlt")}
                width={372}
                height={383}
                className="h-auto w-full rounded-lg border border-border/70 bg-background shadow-xs"
              />
            </div>
          </div>
          <figcaption className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("flow.caption")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
