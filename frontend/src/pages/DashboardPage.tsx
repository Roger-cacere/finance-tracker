import { useEffect, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";
import { Button } from "../components/Button";
import { SummaryCard } from "../components/dashboard/SummaryCard";
import { MonthlyChart } from "../components/dashboard/MonthlyChart";
import { ExpensesChart } from "../components/dashboard/ExpensesChart";
import { RecentTransactions } from "../components/dashboard/RecentTransactions";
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
  monthly: MonthlySummary[];
  recent: Transaction[];
}

export function DashboardPage() {
  const [year, setYear] = useState(
    () => new Date().getFullYear()
  );

  const [data, setData] = useState<DashboardData | null>(
    null
  );

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadDashboard() {
      setIsLoading(true);
      setError("");

      try {
        const [summary, expenses, monthly, recent] =
          await Promise.all([
            getDashboardSummary(),
            getExpensesByCategory(),
            getMonthlySummary(year),
            getRecentTransactions(),
          ]);

        if (isActive) {
          setData({
            summary,
            expenses,
            monthly,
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
  }, [year, refreshCount]);

  function refreshDashboard() {
    setRefreshCount((count) => count + 1);
  }

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Resumen financiero</h1>
          <p>Conocé el estado de tus finanzas personales.</p>
        </div>

        <Button
          variant="secondary"
          onClick={refreshDashboard}
          isLoading={isLoading}
        >
          {!isLoading && <RefreshCw size={17} />}
          Actualizar
        </Button>
      </div>

      {error ? (
        <section className="dashboard-panel empty-state">
          <h3>Ocurrió un error</h3>
          <p>{error}</p>

          <Button onClick={refreshDashboard}>
            Reintentar
          </Button>
        </section>
      ) : isLoading || !data ? (
        <div className="dashboard-loading">
          <LoaderCircle
            size={32}
            className="loading-spinner"
          />
          <p>Cargando tus finanzas...</p>
        </div>
      ) : (
        <>
          <div className="summary-grid">
            <SummaryCard
              title="Balance total"
              amount={data.summary.balance}
              icon={Wallet}
              description={`${data.summary.transaction_count} movimientos registrados`}
            />

            <SummaryCard
              title="Ingresos totales"
              amount={data.summary.total_income}
              icon={TrendingUp}
              variant="income"
              description="Todos tus ingresos registrados"
            />

            <SummaryCard
              title="Gastos totales"
              amount={data.summary.total_expenses}
              icon={TrendingDown}
              variant="expense"
              description="Todos tus gastos registrados"
            />
          </div>

          <div className="charts-grid">
            <MonthlyChart
              data={data.monthly}
              year={year}
              onYearChange={setYear}
            />

            <ExpensesChart data={data.expenses} />
          </div>

          <RecentTransactions
            transactions={data.recent}
          />
        </>
      )}
    </div>
  );
}