import type { LucideIcon } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

interface SummaryCardProps {
  title: string;
  amount: string;
  icon: LucideIcon;
  variant?: "balance" | "income" | "expense";
  description: string;
}

export function SummaryCard({
  title,
  amount,
  icon: Icon,
  variant = "balance",
  description,
}: SummaryCardProps) {
  return (
    <article
      className={`summary-card summary-card--${variant}`}
    >
      <div className="summary-card-header">
        <span>{title}</span>

        <div className="summary-card-icon">
          <Icon size={22} />
        </div>
      </div>

      <strong className="summary-card-amount">
        {formatCurrency(amount)}
      </strong>

      <p>{description}</p>
    </article>
  );
}