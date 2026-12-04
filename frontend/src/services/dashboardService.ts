import { api } from "./api";
import type {
  DashboardSummary,
  CategoryExpenseSummary,
  MonthlySummary,
} from "../types/dashboard";
import type { Transaction } from "../types/transaction";

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const response = await api.get<DashboardSummary>(
    "/dashboard/summary"
  );

  return response.data;
}

export async function getExpensesByCategory(): Promise<
  CategoryExpenseSummary[]
> {
  const response = await api.get<CategoryExpenseSummary[]>(
    "/dashboard/categories"
  );

  return response.data;
}

export async function getMonthlySummary(
  year: number
): Promise<MonthlySummary[]> {
  const response = await api.get<MonthlySummary[]>(
    "/dashboard/monthly",
    {
      params: { year },
    }
  );

  return response.data;
}

export async function getRecentTransactions(
  limit = 5
): Promise<Transaction[]> {
  const response = await api.get<Transaction[]>(
    "/dashboard/recent",
    {
      params: { limit },
    }
  );

  return response.data;
}