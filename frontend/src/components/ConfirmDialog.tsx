import { AlertTriangle } from "lucide-react";
import { Modal } from "./Modal";
import { Button } from "./Button";

interface ConfirmDialogProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ConfirmDialog({
  title,
  message,
  onConfirm,
  onCancel,
  isLoading = false,
}: ConfirmDialogProps) {
  return (
    <Modal
      title={title}
      onClose={onCancel}
      isBusy={isLoading}
    >
      <div className="confirm-content">
        <div className="confirm-icon">
          <AlertTriangle size={28} />
        </div>

        <p>{message}</p>

        <span>Esta acción no se puede deshacer.</span>
      </div>

      <div className="modal-actions">
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancelar
        </Button>

        <Button
          variant="danger"
          onClick={onConfirm}
          isLoading={isLoading}
        >
          Eliminar
        </Button>
      </div>
    </Modal>
  );
}