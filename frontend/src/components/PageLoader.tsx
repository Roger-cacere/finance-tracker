import { LoaderCircle } from "lucide-react";

interface PageLoaderProps {
  message?: string;
}

export function PageLoader({
  message = "Cargando página...",
}: PageLoaderProps) {
  return (
    <div
      className="dashboard-loading"
      role="status"
      aria-live="polite"
    >
      <LoaderCircle
        size={32}
        className="loading-spinner"
        aria-hidden="true"
      />

      <p>{message}</p>
    </div>
  );
}