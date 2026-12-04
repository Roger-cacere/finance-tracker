import { useEffect, useState } from "react";
import { getTransactions } from "../services/transactionService";
import { getCategories } from "../services/categoryService";

import type { Category } from "../types/category";

import type {
  PaginatedTransactions,
  TransactionFilters,
} from "../types/transaction";

const INITIAL_FILTERS: TransactionFilters = {
  category_type: "",
  category_id: "",
  start_date: "",
  end_date: "",
  search: "",
};

export function useTransactions() {
  const [categories, setCategories] = useState<
    Category[]
  >([]);

  const [data, setData] =
    useState<PaginatedTransactions | null>(null);

  const [filters, setFilters] =
    useState<TransactionFilters>(INITIAL_FILTERS);

  const [appliedFilters, setAppliedFilters] =
    useState<TransactionFilters>(INITIAL_FILTERS);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [isLoading, setIsLoading] = useState(true);

  const [isCategoriesLoading, setIsCategoriesLoading] =
    useState(true);

  const [error, setError] = useState("");
  const [categoriesError, setCategoriesError] =
    useState("");

  const [refreshCount, setRefreshCount] = useState(0);

  const [categoriesRefreshCount, setCategoriesRefreshCount] =
    useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadCategories() {
      setIsCategoriesLoading(true);
      setCategoriesError("");

      try {
        const result = await getCategories();

        if (isActive) {
          setCategories(result);
        }
      } catch {
        if (isActive) {
          setCategoriesError(
            "No pudimos cargar las categorías."
          );
        }
      } finally {
        if (isActive) {
          setIsCategoriesLoading(false);
        }
      }
    }

    void loadCategories();

    return () => {
      isActive = false;
    };
  }, [categoriesRefreshCount]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setPage(1);
      setAppliedFilters(filters);
    }, 350);

    return () => clearTimeout(timeout);
  }, [filters]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTransactions() {
      setIsLoading(true);
      setError("");

      try {
        const result = await getTransactions(
          appliedFilters,
          page,
          pageSize,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError(
            "No pudimos cargar las transacciones."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadTransactions();

    return () => controller.abort();
  }, [
    appliedFilters,
    page,
    pageSize,
    refreshCount,
  ]);

  function changePageSize(newPageSize: number) {
    setPage(1);
    setPageSize(newPageSize);
  }

  function resetFilters() {
    setFilters(INITIAL_FILTERS);
  }

  function refreshTransactions() {
    setRefreshCount((count) => count + 1);
  }

  function retry() {
    refreshTransactions();

    if (categoriesError) {
      setCategoriesRefreshCount(
        (count) => count + 1
      );
    }
  }

  return {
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
    isLoading: isLoading || isCategoriesLoading,
    error: error || categoriesError,
  };
}