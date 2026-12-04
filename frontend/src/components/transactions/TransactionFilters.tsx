import { Search, FilterX } from "lucide-react";
import { Button } from "../Button";
import type { Category } from "../../types/category";
import type {
  TransactionFilters as Filters,
  TransactionType,
} from "../../types/transaction";

interface TransactionFiltersProps {
  filters: Filters;
  categories: Category[];
  onChange: (filters: Filters) => void;
  onReset: () => void;
}

export function TransactionFilters({
  filters,
  categories,
  onChange,
  onReset,
}: TransactionFiltersProps) {
  const availableCategories = categories.filter(
    (category) =>
      !filters.category_type ||
      category.type === filters.category_type
  );

  return (
    <div className="transaction-filters">
      <div className="search-field">
        <Search size={19} />

        <input
          className="form-input"
          placeholder="Buscar transacciones..."
          aria-label="Buscar transacciones"
          value={filters.search}
          onChange={(event) =>
            onChange({
              ...filters,
              search: event.target.value,
            })
          }
        />
      </div>

      <div className="filter-grid">
        <div className="form-field">
          <label htmlFor="filter-type">Tipo</label>

          <select
            id="filter-type"
            className="form-input"
            value={filters.category_type}
            onChange={(event) =>
              onChange({
                ...filters,
                category_type: event.target.value as
                  | TransactionType
                  | "",
                category_id: "",
              })
            }
          >
            <option value="">Todos los tipos</option>
            <option value="income">Ingresos</option>
            <option value="expense">Gastos</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="filter-category">
            Categoría
          </label>

          <select
            id="filter-category"
            className="form-input"
            value={filters.category_id}
            onChange={(event) =>
              onChange({
                ...filters,
                category_id: event.target.value,
              })
            }
          >
            <option value="">
              Todas las categorías
            </option>

            {availableCategories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="filter-start-date">
            Desde
          </label>

          <input
            id="filter-start-date"
            className="form-input"
            type="date"
            value={filters.start_date}
            max={filters.end_date || undefined}
            onChange={(event) =>
              onChange({
                ...filters,
                start_date: event.target.value,
              })
            }
          />
        </div>

        <div className="form-field">
          <label htmlFor="filter-end-date">
            Hasta
          </label>

          <input
            id="filter-end-date"
            className="form-input"
            type="date"
            value={filters.end_date}
            min={filters.start_date || undefined}
            onChange={(event) =>
              onChange({
                ...filters,
                end_date: event.target.value,
              })
            }
          />
        </div>
      </div>

      <div className="filter-actions">
        <Button
          variant="secondary"
          onClick={onReset}
        >
          <FilterX size={17} />
          Limpiar filtros
        </Button>
      </div>
    </div>
  );
}