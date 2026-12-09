import { getTranslations } from "next-intl/server";

export async function ValuePillarsSection() {
  const t = await getTranslations("landing.value");

  const pillars = ["track", "understand", "improve"] as const;

  return (
    <section
      id={t("id")}
      className="scroll-mt-20 border-t border-border/70 bg-background"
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

        <ol className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-12">
          {pillars.map((pillar, index) => (
            <li key={pillar}>
              <p className="font-display text-4xl font-medium tabular-nums text-primary/35">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display mt-4 text-xl font-semibold tracking-tight text-foreground">
                {t(`pillars.${pillar}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t(`pillars.${pillar}.description`)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
