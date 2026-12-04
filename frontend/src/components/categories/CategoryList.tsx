import {
  TrendingUp,
  TrendingDown,
  Tag,
  Pencil,
  Trash2,
} from "lucide-react";
import type { Category } from "../../types/category";
import type { TransactionType } from "../../types/transaction";

interface CategoryListProps {
  categories: Category[];
  type: TransactionType;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
}

export function CategoryList({
  categories,
  type,
  onEdit,
  onDelete,
}: CategoryListProps) {
  const isIncome = type === "income";

  const Icon = isIncome
    ? TrendingUp
    : TrendingDown;

  const title = isIncome
    ? "Categorías de ingresos"
    : "Categorías de gastos";

  return (
    <section className="dashboard-panel category-panel">
      <div className="category-panel-header">
        <div className={`category-icon ${type}`}>
          <Icon size={24} />
        </div>

        <div>
          <h2>{title}</h2>

          <p>
            {categories.length}{" "}
            {categories.length === 1
              ? "categoría"
              : "categorías"}
          </p>
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="empty-state">
          <Tag size={36} />

          <h3>No hay categorías</h3>

          <p>
            Creá una categoría para organizar
            tus {isIncome ? "ingresos" : "gastos"}.
          </p>
        </div>
      ) : (
        <div className="category-list">
          {categories.map((category) => (
            <div
              className="category-item"
              key={category.id}
            >
              <div className="category-item-name">
                <Tag
                  size={19}
                  className={`category-tag ${type}`}
                />

                <strong>{category.name}</strong>
              </div>

              <div className="table-actions">
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => onEdit(category)}
                  title="Editar categoría"
                  aria-label={`Editar ${category.name}`}
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  className="icon-button delete-button"
                  onClick={() => onDelete(category)}
                  title="Eliminar categoría"
                  aria-label={`Eliminar ${category.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}