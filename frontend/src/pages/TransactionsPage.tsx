import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "../components/Button";
import { PageLoader } from "../components/PageLoader";
import { Pagination } from "../components/Pagination";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { TransactionForm } from "../components/transactions/TransactionForm";
import { TransactionFilters } from "../components/transactions/TransactionFilters";
import { TransactionTable } from "../components/transactions/TransactionTable";

import { useTransactions } from "../hooks/useTransactions";

import {
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../services/transactionService";

import type {
  Transaction,
  TransactionPayload,
} from "../types/transaction";

export function TransactionsPage() {
  const {
    categories,
    data,
    filters,
    setFilters,
    setPage,
    pageSize,
    changePageSize,
    resetFilters,
    refreshTransactions,
    retry,
    isLoading,
    error,
  } = useTransactions();

  const [isDeleting, setIsDeleting] =
    useState(false);

  const [isFormOpen, setIsFormOpen] =
    useState(false);

  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | undefined>(undefined);

  const [deletingTransaction, setDeletingTransaction] =
    useState<Transaction | null>(null);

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

        setPage(1);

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
          onReset={resetFilters}
        />

        {error ? (
          <div className="empty-state">
            <h3>Ocurrió un error</h3>
            <p>{error}</p>

            <Button onClick={retry}>
              Reintentar
            </Button>
          </div>
        ) : isLoading ? (
          <PageLoader
            message="Cargando transacciones..."
          />
        ) : data ? (
          <>
            <TransactionTable
              transactions={data.items}
              onEdit={openEditForm}
              onDelete={setDeletingTransaction}
            />

            <Pagination
              page={data.page}
              pageSize={pageSize}
              total={data.total}
              totalPages={data.total_pages}
              onPageChange={setPage}
              onPageSizeChange={changePageSize}
            />
          </>
        ) : null}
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