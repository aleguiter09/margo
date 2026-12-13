import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { Card } from "@/ui/card";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";
import { getSignedAmountClass } from "@/modules/shared/utils/movement-amount-class";
import { MockMovementRow } from "./MockMovementRow";

export async function MovementsPreviewMock() {
  const [locale, format, tCategories, tLanding] = await Promise.all([
    getLocale(),
    getFormatter(),
    getTranslations("categories"),
    getTranslations("landing.mocks"),
  ]);

  const date = new Date("2026-12-05");
  const headerDate = format.dateTime(date, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  const rowDate = format.dateTime(date, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const dayTotal = 2800 - 64.5 + 500 - 850;

  return (
    <div aria-hidden="true" className="h-full">
      <Card className="mb-0 border-b-4 border-b-primary px-3 py-2">
        <div className="flex items-center justify-between px-2 pb-2 pt-1">
          <p className="text-xs font-medium text-foreground">{headerDate}</p>
          <span
            className={`text-xs font-semibold ${getSignedAmountClass(dayTotal)}`}
          >
            {formatCurrency(locale, dayTotal, 2)}
          </span>
        </div>
        <div className="flex flex-col">
          <MockMovementRow
            description={tLanding("salary")}
            category={tCategories("salary")}
            amount={2800}
            type="income"
            icon="salary"
            color="green"
            date={rowDate}
            locale={locale}
          />
          <MockMovementRow
            description={tLanding("groceries")}
            category={tCategories("market")}
            amount={64.5}
            type="expense"
            icon="market"
            color="orange"
            date={rowDate}
            locale={locale}
          />
          <MockMovementRow
            description={tLanding("transfer")}
            category={tCategories("transfer")}
            amount={500}
            type="transfer"
            icon="transfer"
            color="violet"
            date={rowDate}
            locale={locale}
          />
          <MockMovementRow
            description={tLanding("housing")}
            category={tCategories("home")}
            amount={850}
            type="expense"
            icon="home"
            color="blue"
            date={rowDate}
            locale={locale}
          />
        </div>
      </Card>
    </div>
  );
}
