import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Logo } from "../components/Logo";
import { Button } from "../components/Button";
import { ThemeToggle } from "../components/ThemeToggle";

export function WelcomePage() {
  const navigate = useNavigate();

  return (
    <main className="welcome-page">
      <header className="welcome-header">
        <Logo />
        <ThemeToggle />
      </header>

      <section className="welcome-content">
        <div className="welcome-icon">
          <TrendingUp size={40} />
        </div>

        <span className="welcome-label">
          TUS FINANZAS, TU CONTROL
        </span>

        <h1>
          Tomá el control de
          <span> tus finanzas.</span>
        </h1>

        <p>
          Administrá tus ingresos, organizá tus gastos y
          conocé cómo evoluciona tu dinero desde un único
          lugar.
        </p>

        <div className="welcome-actions">
          <Button onClick={() => navigate("/register")}>
            Comenzar
            <ArrowRight size={18} />
          </Button>

          <Button
            variant="secondary"
            onClick={() => navigate("/login")}
          >
            Iniciar sesión
          </Button>
        </div>

        <div className="welcome-security">
          <ShieldCheck size={18} />
          <span>Tu información protegida</span>
        </div>
      </section>
    </main>
  );
}