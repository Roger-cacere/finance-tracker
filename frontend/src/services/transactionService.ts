import { api } from "./api";
import type {
  Transaction,
  TransactionPayload,
  TransactionFilters,
  PaginatedTransactions,
} from "../types/transaction";

export async function getTransactions(
  filters?: TransactionFilters,
  page = 1,
  pageSize = 10,
  signal?: AbortSignal
): Promise<PaginatedTransactions> {
  const response = await api.get<PaginatedTransactions>(
    "/transactions",
    {
      signal,
      params: {
        category_type:
          filters?.category_type || undefined,

        category_id:
          filters?.category_id || undefined,

        start_date:
          filters?.start_date || undefined,

        end_date:
          filters?.end_date || undefined,

        search:
          filters?.search.trim() || undefined,

        page,
        page_size: pageSize,
      },
    }
  );

  return response.data;
}

export async function createTransaction(
  transaction: TransactionPayload
): Promise<Transaction> {
  const response = await api.post<Transaction>(
    "/transactions",
    transaction
  );

  return response.data;
}

export async function updateTransaction(
  transactionId: number,
  transaction: TransactionPayload
): Promise<Transaction> {
  const response = await api.put<Transaction>(
    `/transactions/${transactionId}`,
    transaction
  );

  return response.data;
}

export async function deleteTransaction(
  transactionId: number
): Promise<void> {
  await api.delete(`/transactions/${transactionId}`);
}