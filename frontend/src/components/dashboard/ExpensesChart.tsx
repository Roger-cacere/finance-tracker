import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartPie } from "lucide-react";
import type {
  CategoryExpenseSummary,
} from "../../types/dashboard";
import { formatCurrency } from "../../utils/formatters";

const CHART_COLORS = [
  "#34d399",
  "#60a5fa",
  "#fbbf24",
  "#a78bfa",
  "#fb7185",
  "#22d3ee",
  "#fb923c",
  "#818cf8",
];

interface ExpensesChartProps {
  data: CategoryExpenseSummary[];
}

export function ExpensesChart({
  data,
}: ExpensesChartProps) {
  const chartData = data.map((item, index) => ({
    name: item.category_name,
    value: Number(item.total_amount),
    fill: CHART_COLORS[index % CHART_COLORS.length],
  }));

  const total = chartData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <section className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h2>Gastos por categoría</h2>
          <p>Distribución de tus gastos totales</p>
        </div>
      </div>

      {chartData.length === 0 ? (
        <div className="empty-state">
          <ChartPie size={40} />
          <h3>Todavía no hay gastos</h3>
          <p>Registrá un gasto para ver su distribución.</p>
        </div>
      ) : (
        <>
          <div className="expenses-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="60%"
                  outerRadius="85%"
                  paddingAngle={3}
                  stroke="none"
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
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="expenses-legend">
            {chartData.map((item, index) => (
              <div
                className="expenses-legend-item"
                key={data[index].category_id}
              >
                <span
                  className="legend-dot"
                  style={{ backgroundColor: item.fill }}
                />

                <span className="legend-name">
                  {item.name}
                </span>

                <strong>
                  {((item.value / total) * 100).toFixed(1)}%
                </strong>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}