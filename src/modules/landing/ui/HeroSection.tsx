import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Button } from "@/ui/button";

export async function HeroSection() {
  const t = await getTranslations("landing");

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {t("hero.headline")}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            {t("hero.subtitle")}
          </p>
          <div className="mt-10 flex justify-center lg:justify-start">
            <Button size="lg" asChild>
              <Link href="/register">{t("hero.cta")}</Link>
            </Button>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <Image
            src="/landing/hero-dashboard.png"
            alt={t("hero.previewLabel")}
            width={1265}
            height={580}
            className="h-auto w-full rounded-xl border border-border/70 bg-background shadow-sm"
            priority
          />
        </div>
      </div>
    </section>
  );
}
