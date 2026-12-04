export type TransactionType = "income" | "expense";

export interface Transaction {
  id: number;
  category_id: number;
  category_name: string;
  category_type: TransactionType;
  amount: string;
  description: string | null;
  date: string;
  created_at: string;
}

export interface TransactionPayload {
  category_id: number;
  amount: string;
  description: string | null;
  date: string;
}

export interface TransactionFilters {
  category_type: TransactionType | "";
  category_id: string;
  start_date: string;
  end_date: string;
  search: string;
}

export interface PaginatedTransactions {
  items: Transaction[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}