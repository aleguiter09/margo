import { CategoryIcon } from "@/modules/shared/ui/common/CategoryIcon";
import { cn } from "@/modules/shared/utils/cn";
import { formatCurrency } from "@/modules/shared/utils/formatCurrency";
import { getMovementAmountClass } from "@/modules/shared/utils/movement-amount-class";

export type MockMovementRowProps = Readonly<{
  description: string;
  category: string;
  amount: number;
  type: "income" | "expense" | "transfer";
  icon: string;
  color: string;
  date: string;
  locale: string;
}>;

export function MockMovementRow({
  description,
  category,
  amount,
  type,
  icon,
  color,
  date,
  locale,
}: MockMovementRowProps) {
  const displayAmount = formatCurrency(
    locale,
    type === "expense" ? -amount : amount,
    2,
  );

  return (
    <div className="flex items-center justify-between border-b border-border px-1 py-2 last:border-none">
      <div className="flex items-center gap-3">
        <CategoryIcon icon={icon} color={color} />
        <div className="flex flex-col">
          <span className="text-sm font-medium">{description}</span>
          <span className="text-xs text-muted-foreground">{category}</span>
        </div>
      </div>
      <div className="flex flex-col gap-1 text-right">
        <span
          className={cn("text-sm font-medium", getMovementAmountClass(type))}
        >
          {displayAmount}
        </span>
        <span className="text-xs text-muted-foreground">{date}</span>
      </div>
    </div>
  );
}
