import { Menu } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "../hooks/useAuth";

interface HeaderProps {
  onOpenMenu: () => void;
}

export function Header({ onOpenMenu }: HeaderProps) {
  const { user } = useAuth();

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <button
          type="button"
          className="icon-button mobile-menu-button"
          onClick={onOpenMenu}
          aria-label="Abrir menú"
        >
          <Menu size={22} />
        </button>

        <div>
          <strong>¡Hola, {user?.name}!</strong>
          <p>Bienvenido a Finance Tracker</p>
        </div>
      </div>

      <div className="header-actions">
        <ThemeToggle />

        <div className="user-avatar">
          {user?.name.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}