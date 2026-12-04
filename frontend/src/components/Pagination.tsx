import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "./Button";

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export function Pagination({
  page,
  pageSize,
  total,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const firstItem =
    total === 0 ? 0 : (page - 1) * pageSize + 1;

  const lastItem = Math.min(
    page * pageSize,
    total
  );

  return (
    <div className="pagination">
      <p className="pagination-info">
        Mostrando {firstItem}–{lastItem} de {total}
      </p>

      <div className="pagination-controls">
        <select
          className="dashboard-select"
          aria-label="Registros por página"
          value={pageSize}
          onChange={(event) =>
            onPageSizeChange(
              Number(event.target.value)
            )
          }
        >
          <option value={10}>10 por página</option>
          <option value={25}>25 por página</option>
          <option value={50}>50 por página</option>
        </select>

        <Button
          variant="secondary"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Página anterior"
        >
          <ChevronLeft size={18} />
        </Button>

        <span className="pagination-page">
          {page} / {Math.max(1, totalPages)}
        </span>

        <Button
          variant="secondary"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Página siguiente"
        >
          <ChevronRight size={18} />
        </Button>
      </div>
    </div>
  );
}