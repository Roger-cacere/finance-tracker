import { api } from "./api";
import type {
  Category,
  CategoryCreate,
  CategoryUpdate,
} from "../types/category";
import type { TransactionType } from "../types/transaction";

export async function getCategories(
  categoryType?: TransactionType
): Promise<Category[]> {
  const response = await api.get<Category[]>(
    "/categories",
    {
      params: {
        category_type: categoryType,
      },
    }
  );

  return response.data;
}

export async function createCategory(
  category: CategoryCreate
): Promise<Category> {
  const response = await api.post<Category>(
    "/categories",
    category
  );

  return response.data;
}

export async function updateCategory(
  categoryId: number,
  category: CategoryUpdate
): Promise<Category> {
  const response = await api.put<Category>(
    `/categories/${categoryId}`,
    category
  );

  return response.data;
}

export async function deleteCategory(
  categoryId: number
): Promise<void> {
  await api.delete(`/categories/${categoryId}`);
}