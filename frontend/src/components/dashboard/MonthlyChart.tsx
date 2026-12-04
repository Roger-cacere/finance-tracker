import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { PageLoader } from "../PageLoader";
import type { MonthlySummary } from "../../types/dashboard";
import {
  formatCurrency,
  formatCompactCurrency,
  MONTH_NAMES,
} from "../../utils/formatters";

interface MonthlyChartProps {
  data: MonthlySummary[];
  year: number;
  onYearChange: (year: number) => void;
  isLoading: boolean;
  error: string;
}

export function MonthlyChart({
  data,
  year,
  onYearChange,
  isLoading,
  error,
}: MonthlyChartProps) {
  const [currentYear] = useState(
    () => new Date().getFullYear()
  );

  const availableYears = Array.from(
    { length: 5 },
    (_, index) => currentYear - index
  );

  const chartData = data.map((item) => ({
    month: MONTH_NAMES[item.month - 1],
    income: Number(item.total_income),
    expenses: Number(item.total_expenses),
  }));

  return (
    <section className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h2>Ingresos y gastos</h2>
          <p>Comparación mensual de tus movimientos</p>
        </div>

        <select
          className="dashboard-select"
          aria-label="Seleccionar año"
          value={year}
          onChange={(event) =>
            onYearChange(Number(event.target.value))
          }
        >
          {availableYears.map((availableYear) => (
            <option
              key={availableYear}
              value={availableYear}
            >
              {availableYear}
            </option>
          ))}
        </select>
      </div>

      <div className="chart-container">
        {isLoading ? (
          <div className="chart-loading">
            <PageLoader message="Actualizando gráfico..." />
          </div>
        ) : error ? (
          <div className="empty-state" role="alert">
            <p>{error}</p>
          </div>
        ) : (
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart
              data={chartData}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid
                stroke="var(--color-border)"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                tick={{
                  fill: "var(--color-text-secondary)",
                  fontSize: 12,
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                width={65}
                tickFormatter={formatCompactCurrency}
                tick={{
                  fill: "var(--color-text-secondary)",
                  fontSize: 11,
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                formatter={(value) =>
                  formatCurrency(Number(value ?? 0))
                }
                contentStyle={{
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                  color: "var(--color-text)",
                }}
                labelStyle={{
                  color: "var(--color-text)",
                }}
              />

              <Legend />

              <Bar
                dataKey="income"
                name="Ingresos"
                fill="var(--color-income)"
                radius={[4, 4, 0, 0]}
                maxBarSize={24}
              />

              <Bar
                dataKey="expenses"
                name="Gastos"
                fill="var(--color-expense)"
                radius={[4, 4, 0, 0]}
                maxBarSize={24}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}