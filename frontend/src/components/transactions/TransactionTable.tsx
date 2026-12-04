import {
  ArrowDownLeft,
  ArrowUpRight,
  Pencil,
  Trash2,
  Receipt,
} from "lucide-react";
import type { Transaction } from "../../types/transaction";
import {
  formatCurrency,
  formatDate,
} from "../../utils/formatters";

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

export function TransactionTable({
  transactions,
  onEdit,
  onDelete,
}: TransactionTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <Receipt size={40} />
        <h3>No se encontraron transacciones</h3>
        <p>
          Registrá un movimiento o modificá los filtros.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Descripción</th>
              <th>Categoría</th>
              <th>Tipo</th>
              <th>Fecha</th>
              <th>Importe</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => {
              const isIncome =
                transaction.category_type === "income";

              const typeClass = isIncome
                ? "income"
                : "expense";

              const Icon = isIncome
                ? ArrowDownLeft
                : ArrowUpRight;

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

                  <td>
                    <span
                      className={`type-badge ${typeClass}`}
                    >
                      {isIncome ? "Ingreso" : "Gasto"}
                    </span>
                  </td>

                  <td>{formatDate(transaction.date)}</td>

                  <td
                    className={`transaction-amount ${typeClass}`}
                  >
                    {isIncome ? "+" : "−"}
                    {formatCurrency(transaction.amount)}
                  </td>

                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        className="icon-button"
                        onClick={() => onEdit(transaction)}
                        title="Editar transacción"
                        aria-label="Editar transacción"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="icon-button delete-button"
                        onClick={() => onDelete(transaction)}
                        title="Eliminar transacción"
                        aria-label="Eliminar transacción"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        {transactions.length} transacciones encontradas
      </div>
    </>
  );
}