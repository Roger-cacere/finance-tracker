import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
  isBusy?: boolean;
}

export function Modal({
  title,
  description,
  children,
  onClose,
  isBusy = false,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    return () => {
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();

        if (!isBusy) {
          onClose();
        }
      }}
    >
      <div className="modal-header">
        <div>
          <h2>{title}</h2>

          {description && <p>{description}</p>}
        </div>

        <button
          type="button"
          className="icon-button"
          onClick={onClose}
          disabled={isBusy}
          aria-label="Cerrar ventana"
        >
          <X size={20} />
        </button>
      </div>

      <div className="modal-content">
        {children}
      </div>
    </dialog>
  );
}