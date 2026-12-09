import Image from "next/image";
import { getTranslations } from "next-intl/server";

const SHOWCASES = [
  {
    key: "accounts",
    src: "/landing/showcase-accounts.png",
    width: 372,
    height: 383,
  },
  {
    key: "movements",
    src: "/landing/showcase-movements.png",
    width: 372,
    height: 383,
  },
  {
    key: "analytics",
    src: "/landing/showcase-analytics.png",
    width: 372,
    height: 383,
  },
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

        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {SHOWCASES.map((item) => (
            <li key={item.key} className="flex flex-col gap-3">
              <Image
                src={item.src}
                alt={t(`labels.${item.key}`)}
                width={item.width}
                height={item.height}
                className="h-auto w-full rounded-lg border border-border/70 bg-background shadow-xs"
              />
              <p className="text-sm font-medium text-foreground">
                {t(`labels.${item.key}`)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
