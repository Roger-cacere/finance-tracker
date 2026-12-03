import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../components/Logo";
import { ThemeToggle } from "../components/ThemeToggle";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({
  children,
}: AuthLayoutProps) {
  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link to="/">
          <Logo />
        </Link>

        <ThemeToggle />
      </header>

      <section className="auth-content">
        <div className="auth-card">
          {children}
        </div>
      </section>

      <footer className="auth-footer">
        Finance Tracker · Finanzas personales
      </footer>
    </main>
  );
}