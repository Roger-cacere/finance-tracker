import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { Plus, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../components/Button";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { CategoryForm } from "../components/categories/CategoryForm";
import { CategoryList } from "../components/categories/CategoryList";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/categoryService";
import type { Category } from "../types/category";
import type { CategoryFormData } from "../schemas/categorySchema";

export function CategoriesPage() {
  const [categories, setCategories] = useState<
    Category[]
  >([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [editingCategory, setEditingCategory] =
    useState<Category | undefined>(undefined);

  const [deletingCategory, setDeletingCategory] =
    useState<Category | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadCategories() {
      setIsLoading(true);
      setError("");

      try {
        const categoryData = await getCategories();

        if (isActive) {
          setCategories(categoryData);
        }
      } catch {
        if (isActive) {
          setError(
            "No pudimos cargar las categorías."
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadCategories();

    return () => {
      isActive = false;
    };
  }, [refreshCount]);

  const incomeCategories = categories.filter(
    (category) => category.type === "income"
  );

  const expenseCategories = categories.filter(
    (category) => category.type === "expense"
  );

  function refreshCategories() {
    setRefreshCount((count) => count + 1);
  }

  function openCreateForm() {
    setEditingCategory(undefined);
    setIsFormOpen(true);
  }

  function openEditForm(category: Category) {
    setEditingCategory(category);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingCategory(undefined);
  }

  async function handleSave(data: CategoryFormData) {
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, {
          name: data.name,
        });

        toast.success(
          "Categoría actualizada correctamente"
        );
      } else {
        await createCategory(data);

        toast.success(
          "Categoría creada correctamente"
        );
      }

      closeForm();
      refreshCategories();
    } catch (error) {
      if (
        isAxiosError(error) &&
        error.response?.status === 409
      ) {
        toast.error(
          "Ya existe una categoría con ese nombre y tipo"
        );
      } else {
        toast.error(
          "No pudimos guardar la categoría"
        );
      }
    }
  }

  async function handleDelete() {
    if (!deletingCategory) {
      return;
    }

    setIsDeleting(true);

    try {
      await deleteCategory(deletingCategory.id);

      toast.success(
        "Categoría eliminada correctamente"
      );

      setDeletingCategory(null);
      refreshCategories();
    } catch (error) {
      if (
        isAxiosError(error) &&
        error.response?.status === 409
      ) {
        toast.error(
          "No podés eliminar una categoría con transacciones asociadas"
        );

        setDeletingCategory(null);
      } else {
        toast.error(
          "No pudimos eliminar la categoría"
        );
      }
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Categorías</h1>

          <p>
            Organizá tus movimientos financieros.
          </p>
        </div>

        <Button
          onClick={openCreateForm}
          disabled={isLoading || Boolean(error)}
        >
          <Plus size={20} />
          Nueva categoría
        </Button>
      </div>

      {error ? (
        <section className="dashboard-panel empty-state">
          <h3>Ocurrió un error</h3>
          <p>{error}</p>

          <Button onClick={refreshCategories}>
            Reintentar
          </Button>
        </section>
      ) : isLoading ? (
        <div className="dashboard-loading">
          <LoaderCircle
            size={32}
            className="loading-spinner"
          />

          <p>Cargando categorías...</p>
        </div>
      ) : (
        <div className="categories-grid">
          <CategoryList
            categories={incomeCategories}
            type="income"
            onEdit={openEditForm}
            onDelete={setDeletingCategory}
          />

          <CategoryList
            categories={expenseCategories}
            type="expense"
            onEdit={openEditForm}
            onDelete={setDeletingCategory}
          />
        </div>
      )}

      {isFormOpen && (
        <CategoryForm
          category={editingCategory}
          onSubmit={handleSave}
          onClose={closeForm}
        />
      )}

      {deletingCategory && (
        <ConfirmDialog
          title="Eliminar categoría"
          message={`¿Estás seguro de que querés eliminar la categoría "${deletingCategory.name}"?`}
          onConfirm={handleDelete}
          onCancel={() => setDeletingCategory(null)}
          isLoading={isDeleting}
        />
      )}
    </div>
  );
}