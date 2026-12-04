export interface DashboardSummary {
  total_income: string;
  total_expenses: string;
  balance: string;
  transaction_count: number;
}

export interface CategoryExpenseSummary {
  category_id: number;
  category_name: string;
  total_amount: string;
  transaction_count: number;
}

export interface MonthlySummary {
  year: number;
  month: number;
  total_income: string;
  total_expenses: string;
  balance: string;
}