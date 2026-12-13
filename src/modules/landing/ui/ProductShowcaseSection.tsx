import { getTranslations } from "next-intl/server";
import { AccountsPreviewMock } from "./mocks/AccountsPreviewMock";
import { AnalyticsPreviewMock } from "./mocks/AnalyticsPreviewMock";
import { MovementsPreviewMock } from "./mocks/MovementsPreviewMock";

const SHOWCASES = [
  { key: "accounts", Mock: AccountsPreviewMock },
  { key: "movements", Mock: MovementsPreviewMock },
  { key: "analytics", Mock: AnalyticsPreviewMock },
] as const;

export async function ProductShowcaseSection() {
  const t = await getTranslations("landing.showcase");

  return (
    <section
      id={t("id")}
      className="scroll-mt-20 border-t border-border/70 bg-surface"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("subtitle")}
          </p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {SHOWCASES.map(({ key, Mock }) => (
            <li key={key} className="flex flex-col gap-3">
              <Mock />
              <p className="text-sm font-medium text-foreground">
                {t(`labels.${key}`)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
