import { getTranslations } from "next-intl/server";
import { AnalyticsPreviewMock } from "./mocks/AnalyticsPreviewMock";
import { HeroDashboardMock } from "./mocks/HeroDashboardMock";
import { MovementsPreviewMock } from "./mocks/MovementsPreviewMock";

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
            <div aria-label={t("flow.primaryAlt")}>
              <HeroDashboardMock />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div aria-label={t("flow.movementsAlt")}>
                <MovementsPreviewMock />
              </div>
              <div aria-label={t("flow.analyticsAlt")}>
                <AnalyticsPreviewMock />
              </div>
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
