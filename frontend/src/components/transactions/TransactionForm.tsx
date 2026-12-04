import { Link } from "react-router-dom";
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
  transactionSchema,
  type TransactionFormData,
} from "../../schemas/transactionSchema";
import type { Category } from "../../types/category";
import type {
  Transaction,
  TransactionPayload,
} from "../../types/transaction";
import { getTodayDate } from "../../utils/formatters";

interface TransactionFormProps {
  categories: Category[];
  transaction?: Transaction;
  onSubmit: (
    transaction: TransactionPayload
  ) => Promise<void>;
  onClose: () => void;
}

export function TransactionForm({
  categories,
  transaction,
  onSubmit,
  onClose,
}: TransactionFormProps) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),

    defaultValues: {
      category_type:
        transaction?.category_type ?? "expense",

      category_id:
        transaction?.category_id.toString() ?? "",

      amount: transaction?.amount ?? "",

      description:
        transaction?.description ?? "",

      date:
        transaction?.date ?? getTodayDate(),
    },
  });

  const selectedType = useWatch({
    control,
    name: "category_type",
  });

  const availableCategories = categories.filter(
    (category) => category.type === selectedType
  );

  async function submitTransaction(
    data: TransactionFormData
  ) {
    await onSubmit({
      category_id: Number(data.category_id),
      amount: data.amount,
      description: data.description || null,
      date: data.date,
    });
  }

  return (
    <Modal
      title={
        transaction
          ? "Editar transacción"
          : "Nueva transacción"
      }
      description="Administrá tus movimientos financieros."
      onClose={onClose}
      isBusy={isSubmitting}
    >
      <form
        className="transaction-form"
        onSubmit={handleSubmit(submitTransaction)}
        noValidate
      >
        <div className="form-field">
          <label>Tipo de movimiento</label>

          <div className="transaction-type-selector">
            <button
              type="button"
              aria-pressed={selectedType === "income"}
              className={`type-option income ${
                selectedType === "income"
                  ? "type-option--active"
                  : ""
              }`}
              onClick={() => {
                if (selectedType !== "income") {
                  setValue("category_type", "income");
                  setValue("category_id", "");
                }
              }}
            >
              <ArrowDownLeft size={20} />
              Ingreso
            </button>

            <button
              type="button"
              aria-pressed={selectedType === "expense"}
              className={`type-option expense ${
                selectedType === "expense"
                  ? "type-option--active"
                  : ""
              }`}
              onClick={() => {
                if (selectedType !== "expense") {
                  setValue("category_type", "expense");
                  setValue("category_id", "");
                }
              }}
            >
              <ArrowUpRight size={20} />
              Gasto
            </button>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="transaction-category">
            Categoría
          </label>

          <select
            id="transaction-category"
            className="form-input"
            {...register("category_id")}
          >
            <option value="">
              Seleccioná una categoría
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

          {errors.category_id && (
            <span className="form-error">
              {errors.category_id.message}
            </span>
          )}

          {availableCategories.length === 0 && (
            <p className="form-hint">
              No tenés categorías de este tipo.{" "}
              <Link to="/categories">
                Ir a categorías
              </Link>
            </p>
          )}
        </div>

        <div className="form-row">
          <FormField
            label="Importe ($)"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            error={errors.amount?.message}
            {...register("amount")}
          />

          <FormField
            label="Fecha"
            type="date"
            error={errors.date?.message}
            {...register("date")}
          />
        </div>

        <div className="form-field">
          <label htmlFor="transaction-description">
            Descripción (opcional)
          </label>

          <textarea
            id="transaction-description"
            className="form-input form-textarea"
            rows={3}
            placeholder="Descripción del movimiento"
            {...register("description")}
          />

          {errors.description && (
            <span className="form-error">
              {errors.description.message}
            </span>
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
            disabled={availableCategories.length === 0}
          >
            {transaction
              ? "Guardar cambios"
              : "Guardar transacción"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}