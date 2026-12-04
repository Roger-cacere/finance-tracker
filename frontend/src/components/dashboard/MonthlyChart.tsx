import { useState } from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { MonthlySummary } from "../../types/dashboard";
import {
  MONTH_NAMES,
  formatCurrency,
  formatCompactCurrency,
} from "../../utils/formatters";

interface MonthlyChartProps {
  data: MonthlySummary[];
  year: number;
  onYearChange: (year: number) => void;
}

export function MonthlyChart({
  data,
  year,
  onYearChange,
}: MonthlyChartProps) {
  const chartData = data.map((item) => ({
    month: MONTH_NAMES[item.month - 1],
    income: Number(item.total_income),
    expenses: Number(item.total_expenses),
  }));

  const [currentYear] = useState(
  () => new Date().getFullYear() );

  const availableYears = Array.from(
    { length: 5 },
    (_, index) => currentYear - index
  );

  return (
    <section className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h2>Ingresos y gastos</h2>
          <p>Evolución mensual de tus finanzas</p>
        </div>

        <select
          className="dashboard-select"
          value={year}
          onChange={(event) =>
            onYearChange(Number(event.target.value))
          }
          aria-label="Año del gráfico"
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
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{
              top: 10,
              right: 8,
              left: 8,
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
              tick={{ fontSize: 12 }}
              stroke="var(--color-text-secondary)"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fontSize: 11 }}
              stroke="var(--color-text-secondary)"
              tickFormatter={formatCompactCurrency}
              axisLine={false}
              tickLine={false}
              width={65}
            />

            <Tooltip
              formatter={(value) =>
                formatCurrency(Number(value ?? 0))
              }
              contentStyle={{
                backgroundColor: "var(--color-surface)",
                borderColor: "var(--color-border)",
                borderRadius: 12,
                color: "var(--color-text)",
              }}
              cursor={{
                fill: "var(--color-surface-hover)",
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
      </div>
    </section>
  );
}