import { getTranslations } from "next-intl/server";
import { FinalCtaSection } from "../ui/FinalCtaSection";
import { HeroSection } from "../ui/HeroSection";
import { LandingFooter } from "../ui/LandingFooter";
import { LandingHeader } from "../ui/LandingHeader";
import { MarginSection } from "../ui/MarginSection";
import { ProductShowcaseSection } from "../ui/ProductShowcaseSection";

export async function LandingPage() {
  const t = await getTranslations("landing");

  return (
    <>
      <LandingHeader
        brand={t("brand")}
        loginLabel={t("cta.login")}
        registerLabel={t("cta.register")}
        openMenuLabel={t("nav.openMenu")}
      />
      <main id="top">
        <HeroSection />
        <ProductShowcaseSection />
        <MarginSection />
        <FinalCtaSection />
      </main>
      <LandingFooter />
    </>
  );
}
