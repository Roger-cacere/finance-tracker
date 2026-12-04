import { Link } from "react-router-dom";
import {
  ArrowDownLeft,
  ArrowUpRight,
  ArrowRight,
  Receipt,
} from "lucide-react";
import type { Transaction } from "../../types/transaction";
import {
  formatCurrency,
  formatDate,
} from "../../utils/formatters";

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  return (
    <section className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h2>Transacciones recientes</h2>
          <p>Tus últimos movimientos registrados</p>
        </div>

        <Link
          to="/transactions"
          className="panel-link"
        >
          Ver todas
          <ArrowRight size={16} />
        </Link>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <Receipt size={40} />
          <h3>No hay transacciones</h3>
          <p>Agregá tu primer ingreso o gasto.</p>

          <Link
            to="/transactions"
            className="button button--primary"
          >
            Ir a transacciones
          </Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Descripción</th>
                <th>Categoría</th>
                <th>Fecha</th>
                <th>Importe</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => {
                const isIncome =
                  transaction.category_type === "income";

                const Icon = isIncome
                  ? ArrowDownLeft
                  : ArrowUpRight;

                const typeClass = isIncome
                  ? "income"
                  : "expense";

                return (
                  <tr key={transaction.id}>
                    <td>
                      <div className="transaction-description">
                        <div
                          className={`transaction-icon ${typeClass}`}
                        >
                          <Icon size={19} />
                        </div>

                        <strong>
                          {transaction.description ||
                            transaction.category_name}
                        </strong>
                      </div>
                    </td>

                    <td>{transaction.category_name}</td>

                    <td>{formatDate(transaction.date)}</td>

                    <td className={`transaction-amount ${typeClass}`}>
                      {isIncome ? "+" : "−"}
                      {formatCurrency(transaction.amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}