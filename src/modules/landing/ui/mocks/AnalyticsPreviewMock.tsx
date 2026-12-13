import { getLocale, getTranslations } from "next-intl/server";
import { Card } from "@/ui/card";
import { chartColors } from "@/modules/shared/utils/chart-colors";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";

const AREA =
  "M0 88 C40 82 72 78 96 70 C128 60 152 58 176 48 C208 36 240 28 280 18 L320 12 L320 120 L0 120 Z";
const LINE =
  "M0 88 C40 82 72 78 96 70 C128 60 152 58 176 48 C208 36 240 28 280 18 L320 12";

export async function AnalyticsPreviewMock() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("dashboard"),
  ]);

  return (
    <div aria-hidden="true" className="h-full">
      <Card className="flex h-full flex-col border-b-4 border-b-primary py-3">
        <div className="flex shrink-0 flex-col gap-2 px-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold">{t("netWorthTitle")}</p>
            <div className="text-sm font-medium text-income">▲ 4.2%</div>
          </div>
          <p className="text-3xl font-bold">
            {formatCurrency(locale, 18920, 2)}
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            {t("netWorthComparedToPeriodStart")}
            <span>{formatCurrency(locale, 780, 2)}</span>
          </div>
        </div>

        <div className="mt-3 min-h-24 flex-1 px-1">
          <svg
            viewBox="0 0 320 120"
            className="h-24 w-full"
            fill="none"
            preserveAspectRatio="none"
          >
            <path d={AREA} fill={chartColors.chart5} opacity="0.85" />
            <path
              d={LINE}
              stroke={chartColors.primary}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </Card>
    </div>
  );
}
