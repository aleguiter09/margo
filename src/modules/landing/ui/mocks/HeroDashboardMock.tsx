import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { Card } from "@/ui/card";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";
import { MockMovementRow } from "./MockMovementRow";

export async function HeroDashboardMock() {
  const [locale, format, tDashboard, tCategories, tLanding] = await Promise.all([
    getLocale(),
    getFormatter(),
    getTranslations("dashboard"),
    getTranslations("categories"),
    getTranslations("landing.mocks"),
  ]);

  const date = format.dateTime(new Date("2026-12-05"), {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const accounts = [
    { name: tLanding("checking"), balance: 4320 },
    { name: tLanding("savings"), balance: 12100 },
    { name: tLanding("cash"), balance: 2500 },
  ];

  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-sm">
      <Card className="mb-4 border-b-4 border-b-primary px-4 py-3">
        <div className="flex flex-col divide-y">
          <div className="pb-2">
            <p className="text-xs font-medium text-muted-foreground">
              {tDashboard("balanceAllAccounts")}
            </p>
            <p className="text-2xl font-bold tabular-nums">
              {formatCurrency(locale, 18920, 2)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 py-2">
            <div>
              <p className="text-xs text-muted-foreground">
                {tDashboard("monthIncomes")}
              </p>
              <p className="text-base font-semibold tabular-nums text-income">
                {formatCurrency(locale, 3200, 2)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                {tDashboard("monthExpenses")}
              </p>
              <p className="text-base font-semibold tabular-nums text-expense">
                {formatCurrency(locale, 1850, 2)}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <p className="py-1 text-xs font-medium text-muted-foreground">
              {tDashboard("accounts")}
            </p>
            <div className="flex flex-col gap-1.5 pt-1">
              {accounts.map((account) => (
                <div
                  key={account.name}
                  className="flex justify-between gap-2"
                >
                  <p className="mb-0 text-xs text-muted-foreground">
                    {account.name}
                  </p>
                  <p className="text-xs font-medium tabular-nums">
                    {formatCurrency(locale, account.balance, 2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card className="mb-4 py-2 pl-4 pr-3 shadow-sm">
        <p className="mb-2 font-semibold">{tDashboard("lastMovements")}</p>
        <div className="flex flex-col">
          <MockMovementRow
            description={tLanding("salary")}
            category={tCategories("salary")}
            amount={2800}
            type="income"
            icon="salary"
            color="green"
            date={date}
            locale={locale}
          />
          <MockMovementRow
            description={tLanding("groceries")}
            category={tCategories("market")}
            amount={64.5}
            type="expense"
            icon="market"
            color="orange"
            date={date}
            locale={locale}
          />
          <MockMovementRow
            description={tLanding("transfer")}
            category={tCategories("transfer")}
            amount={500}
            type="transfer"
            icon="transfer"
            color="violet"
            date={date}
            locale={locale}
          />
        </div>
        <p className="mb-1 mt-3 text-center font-semibold text-primary">
          {tDashboard("seeAll")}
        </p>
      </Card>
    </div>
  );
}
