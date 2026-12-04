import type { TransactionType } from "./transaction";

export interface Category {
  id: number;
  name: string;
  type: TransactionType;
  created_at: string;
}

export interface CategoryCreate {
  name: string;
  type: TransactionType;
}

export interface CategoryUpdate {
  name: string;
}