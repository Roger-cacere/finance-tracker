import { useEffect, useState } from "react";
import { Plus, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../components/Button";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { TransactionForm } from "../components/transactions/TransactionForm";
import { TransactionFilters } from "../components/transactions/TransactionFilters";
import { TransactionTable } from "../components/transactions/TransactionTable";
import { getCategories } from "../services/categoryService";
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../services/transactionService";
import type { Category } from "../types/category";
import type {
  Transaction,
  TransactionPayload,
  TransactionFilters as Filters,
} from "../types/transaction";

const INITIAL_FILTERS: Filters = {
  category_type: "",
  category_id: "",
  start_date: "",
  end_date: "",
  search: "",
};

export function TransactionsPage() {
  const [transactions, setTransactions] = useState<
    Transaction[]
  >([]);

  const [categories, setCategories] = useState<
    Category[]
  >([]);

  const [filters, setFilters] = useState<Filters>(
    INITIAL_FILTERS
  );

  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | undefined>(undefined);

  const [deletingTransaction, setDeletingTransaction] =
    useState<Transaction | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadData() {
      setIsLoading(true);
      setError("");

      try {
        const [transactionData, categoryData] =
          await Promise.all([
            getTransactions(),
            getCategories(),
          ]);

        if (isActive) {
          setTransactions(transactionData);
          setCategories(categoryData);
        }
      } catch {
        if (isActive) {
          setError(
            "No pudimos cargar las transacciones."
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      isActive = false;
    };
  }, [refreshCount]);

  const searchTerm = filters.search
    .trim()
    .toLowerCase();

  const filteredTransactions = transactions.filter(
    (transaction) => {
      const matchesSearch =
        (transaction.description ?? "")
          .toLowerCase()
          .includes(searchTerm) ||
        transaction.category_name
          .toLowerCase()
          .includes(searchTerm);

      const matchesType =
        !filters.category_type ||
        transaction.category_type ===
          filters.category_type;

      const matchesCategory =
        !filters.category_id ||
        transaction.category_id ===
          Number(filters.category_id);

      const matchesStartDate =
        !filters.start_date ||
        transaction.date >= filters.start_date;

      const matchesEndDate =
        !filters.end_date ||
        transaction.date <= filters.end_date;

      return (
        matchesSearch &&
        matchesType &&
        matchesCategory &&
        matchesStartDate &&
        matchesEndDate
      );
    }
  );

  function refreshTransactions() {
    setRefreshCount((count) => count + 1);
  }

  function openCreateForm() {
    setEditingTransaction(undefined);
    setIsFormOpen(true);
  }

  function openEditForm(transaction: Transaction) {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingTransaction(undefined);
  }

  async function handleSave(
    transaction: TransactionPayload
  ) {
    try {
      if (editingTransaction) {
        await updateTransaction(
          editingTransaction.id,
          transaction
        );

        toast.success(
          "Transacción actualizada correctamente"
        );
      } else {
        await createTransaction(transaction);

        toast.success(
          "Transacción registrada correctamente"
        );
      }

      closeForm();
      refreshTransactions();
    } catch {
      toast.error(
        "No pudimos guardar la transacción"
      );
    }
  }

  async function handleDelete() {
    if (!deletingTransaction) {
      return;
    }

    setIsDeleting(true);

    try {
      await deleteTransaction(
        deletingTransaction.id
      );

      toast.success(
        "Transacción eliminada correctamente"
      );

      setDeletingTransaction(null);
      refreshTransactions();
    } catch {
      toast.error(
        "No pudimos eliminar la transacción"
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Transacciones</h1>
          <p>Administrá tus ingresos y gastos.</p>
        </div>

        <Button
          onClick={openCreateForm}
          disabled={isLoading || Boolean(error)}
        >
          <Plus size={20} />
          Nueva transacción
        </Button>
      </div>

      <section className="dashboard-panel">
        <TransactionFilters
          filters={filters}
          categories={categories}
          onChange={setFilters}
          onReset={() => setFilters(INITIAL_FILTERS)}
        />

        {error ? (
          <div className="empty-state">
            <h3>Ocurrió un error</h3>
            <p>{error}</p>

            <Button onClick={refreshTransactions}>
              Reintentar
            </Button>
          </div>
        ) : isLoading ? (
          <div className="dashboard-loading">
            <LoaderCircle
              size={32}
              className="loading-spinner"
            />

            <p>Cargando transacciones...</p>
          </div>
        ) : (
          <TransactionTable
            transactions={filteredTransactions}
            onEdit={openEditForm}
            onDelete={setDeletingTransaction}
          />
        )}
      </section>

      {isFormOpen && (
        <TransactionForm
          categories={categories}
          transaction={editingTransaction}
          onSubmit={handleSave}
          onClose={closeForm}
        />
      )}

      {deletingTransaction && (
        <ConfirmDialog
          title="Eliminar transacción"
          message={`¿Estás seguro de que querés eliminar "${
            deletingTransaction.description ||
            deletingTransaction.category_name
          }"?`}
          onConfirm={handleDelete}
          onCancel={() => setDeletingTransaction(null)}
          isLoading={isDeleting}
        />
      )}
    </div>
  );
}