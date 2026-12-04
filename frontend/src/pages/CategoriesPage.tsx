import { Layers } from "lucide-react";

export function CategoriesPage() {
  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Categorías</h1>
          <p>Organizá tus movimientos financieros.</p>
        </div>
      </div>

      <section className="dashboard-panel empty-state">
        <Layers size={40} />
        <h3>Gestión de categorías</h3>
        <p>Próximamente implementaremos esta sección.</p>
      </section>
    </div>
  );
}