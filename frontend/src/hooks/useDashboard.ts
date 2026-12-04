import { useEffect, useState } from "react";
import {
  getDashboardSummary,
  getExpensesByCategory,
  getMonthlySummary,
  getRecentTransactions,
} from "../services/dashboardService";
import type {
  DashboardSummary,
  CategoryExpenseSummary,
  MonthlySummary,
} from "../types/dashboard";
import type { Transaction } from "../types/transaction";

interface DashboardData {
  summary: DashboardSummary;
  expenses: CategoryExpenseSummary[];
  recent: Transaction[];
}

export function useDashboard() {
  const [year, setYear] = useState(
    () => new Date().getFullYear()
  );

  const [data, setData] =
    useState<DashboardData | null>(null);

  const [monthlyData, setMonthlyData] =
    useState<MonthlySummary[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  const [isMonthlyLoading, setIsMonthlyLoading] =
    useState(true);

  const [error, setError] = useState("");
  const [monthlyError, setMonthlyError] = useState("");

  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadDashboard() {
      setIsLoading(true);
      setError("");

      try {
        const [summary, expenses, recent] =
          await Promise.all([
            getDashboardSummary(),
            getExpensesByCategory(),
            getRecentTransactions(),
          ]);

        if (isActive) {
          setData({
            summary,
            expenses,
            recent,
          });
        }
      } catch {
        if (isActive) {
          setError(
            "No pudimos cargar tus datos financieros."
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadDashboard();

    return () => {
      isActive = false;
    };
  }, [refreshCount]);

  useEffect(() => {
    let isActive = true;

    async function loadMonthlyData() {
      setIsMonthlyLoading(true);
      setMonthlyError("");

      try {
        const monthly = await getMonthlySummary(year);

        if (isActive) {
          setMonthlyData(monthly);
        }
      } catch {
        if (isActive) {
          setMonthlyError(
            "No pudimos cargar las estadísticas mensuales."
          );
        }
      } finally {
        if (isActive) {
          setIsMonthlyLoading(false);
        }
      }
    }

    void loadMonthlyData();

    return () => {
      isActive = false;
    };
  }, [year, refreshCount]);

  function refreshDashboard() {
    setRefreshCount((count) => count + 1);
  }

  return {
    year,
    setYear,
    data,
    monthlyData,
    isLoading,
    isMonthlyLoading,
    error,
    monthlyError,
    refreshDashboard,
  };
}