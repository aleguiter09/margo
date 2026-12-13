import { getTranslations } from "next-intl/server";
import { AccountsPreviewMock } from "./mocks/AccountsPreviewMock";
import { AnalyticsPreviewMock } from "./mocks/AnalyticsPreviewMock";
import { MovementsPreviewMock } from "./mocks/MovementsPreviewMock";
import { StickySectionRule } from "./StickySectionRule";

const SHOWCASES = [
  { key: "accounts", Mock: AccountsPreviewMock },
  { key: "movements", Mock: MovementsPreviewMock },
  { key: "analytics", Mock: AnalyticsPreviewMock },
] as const;

export async function ProductShowcaseSection() {
  const t = await getTranslations("landing.showcase");

  return (
    <section id={t("id")} className="scroll-mt-20 bg-background">
      <StickySectionRule />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {t("title")}
        </h2>

        <ul className="mt-10 grid items-start gap-8 md:grid-cols-3">
          {SHOWCASES.map(({ key, Mock }) => (
            <li key={key}>
              <Mock />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
