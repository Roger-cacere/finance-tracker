import { LogOut, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../hooks/useAuth";
import { Button } from "../components/Button";
import { Logo } from "../components/Logo";
import { ThemeToggle } from "../components/ThemeToggle";

export function DashboardPage() {
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    toast.success("Sesión cerrada correctamente");
  }

  return (
    <main className="welcome-page">
      <header className="welcome-header">
        <Logo />
        <ThemeToggle />
      </header>

      <section className="welcome-content">
        <div className="welcome-icon">
          <Wallet size={40} />
        </div>

        <h1>
          ¡Hola, <span>{user?.name}!</span>
        </h1>

        <p>
          Iniciaste sesión correctamente en Finance Tracker.
        </p>

        <p>{user?.email}</p>

        <div className="welcome-actions">
          <Button
            variant="secondary"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Cerrar sesión
          </Button>
        </div>
      </section>
    </main>
  );
}