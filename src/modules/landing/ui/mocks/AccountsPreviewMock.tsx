import { getLocale, getTranslations } from "next-intl/server";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";

export async function AccountsPreviewMock() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("landing.mocks"),
  ]);

  const accounts = [
    { name: t("checking"), amount: 4320 },
    { name: t("savings"), amount: 12100 },
    { name: t("cash"), amount: 2500 },
  ];

  return (
    <div aria-hidden="true" className="flex h-full flex-col gap-2">
      <ul className="flex flex-col gap-2 text-sm">
        {accounts.map((account) => (
          <li
            key={account.name}
            className="flex w-full items-center justify-between rounded-lg border border-border bg-card px-4 py-2"
          >
            <p>{account.name}</p>
            <p className="font-medium tabular-nums">
              {formatCurrency(locale, account.amount, 2)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
