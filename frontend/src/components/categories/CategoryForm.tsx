import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";
import { Modal } from "../Modal";
import { Button } from "../Button";
import { FormField } from "../FormField";
import {
  categorySchema,
  type CategoryFormData,
} from "../../schemas/categorySchema";
import type { Category } from "../../types/category";

interface CategoryFormProps {
  category?: Category;
  onSubmit: (data: CategoryFormData) => Promise<void>;
  onClose: () => void;
}

export function CategoryForm({
  category,
  onSubmit,
  onClose,
}: CategoryFormProps) {
  const isEditing = Boolean(category);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),

    defaultValues: {
      name: category?.name ?? "",
      type: category?.type ?? "expense",
    },
  });

  const selectedType = useWatch({
    control,
    name: "type",
  });

  return (
    <Modal
      title={
        isEditing
          ? "Editar categoría"
          : "Nueva categoría"
      }
      description="Organizá tus ingresos y gastos."
      onClose={onClose}
      isBusy={isSubmitting}
    >
      <form
        className="category-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <FormField
          label="Nombre de la categoría"
          placeholder="Ej. Alimentación"
          error={errors.name?.message}
          disabled={isSubmitting}
          {...register("name")}
        />

        <div className="form-field">
          <label>Tipo de categoría</label>

          <div className="transaction-type-selector">
            <button
              type="button"
              aria-pressed={selectedType === "income"}
              disabled={isEditing || isSubmitting}
              className={`type-option income ${
                selectedType === "income"
                  ? "type-option--active"
                  : ""
              }`}
              onClick={() => setValue("type", "income")}
            >
              <ArrowDownLeft size={20} />
              Ingreso
            </button>

            <button
              type="button"
              aria-pressed={selectedType === "expense"}
              disabled={isEditing || isSubmitting}
              className={`type-option expense ${
                selectedType === "expense"
                  ? "type-option--active"
                  : ""
              }`}
              onClick={() => setValue("type", "expense")}
            >
              <ArrowUpRight size={20} />
              Gasto
            </button>
          </div>

          {isEditing && (
            <p className="form-hint">
              El tipo de categoría no puede modificarse.
            </p>
          )}
        </div>

        <div className="modal-actions">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>

          <Button
            type="submit"
            isLoading={isSubmitting}
          >
            {isEditing
              ? "Guardar cambios"
              : "Crear categoría"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}