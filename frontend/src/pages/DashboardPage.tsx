import {
  Wallet,
  TrendingUp,
  TrendingDown,
  RefreshCw,
} from "lucide-react";
import { Button } from "../components/Button";
import { PageLoader } from "../components/PageLoader";
import { SummaryCard } from "../components/dashboard/SummaryCard";
import { MonthlyChart } from "../components/dashboard/MonthlyChart";
import { ExpensesChart } from "../components/dashboard/ExpensesChart";
import { RecentTransactions } from "../components/dashboard/RecentTransactions";
import { useDashboard } from "../hooks/useDashboard";

export function DashboardPage() {
  const {
    year,
    setYear,
    data,
    monthlyData,
    isLoading,
    isMonthlyLoading,
    error,
    monthlyError,
    refreshDashboard,
  } = useDashboard();

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Resumen financiero</h1>

          <p>
            Conocé el estado de tus finanzas personales.
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={refreshDashboard}
          isLoading={isLoading || isMonthlyLoading}
        >
          <RefreshCw size={18} />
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
      ) : !data ? (
        <PageLoader message="Cargando dashboard..." />
      ) : (
        <>
          <div className="summary-grid">
            <SummaryCard
              title="Balance total"
              amount={data.summary.balance}
              icon={Wallet}
              variant="balance"
              description={`${data.summary.transaction_count} movimientos registrados`}
            />

            <SummaryCard
              title="Ingresos totales"
              amount={data.summary.total_income}
              icon={TrendingUp}
              variant="income"
              description="Total de ingresos registrados"
            />

            <SummaryCard
              title="Gastos totales"
              amount={data.summary.total_expenses}
              icon={TrendingDown}
              variant="expense"
              description="Total de gastos registrados"
            />
          </div>

          <div className="charts-grid">
            <MonthlyChart
              data={monthlyData}
              year={year}
              onYearChange={setYear}
              isLoading={isMonthlyLoading}
              error={monthlyError}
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