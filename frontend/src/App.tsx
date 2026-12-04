import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "sonner";

import { useTheme } from "./hooks/useTheme";
import { PublicRoute } from "./routes/PublicRoute";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { PageLoader } from "./components/PageLoader";
import { WelcomePage } from "./pages/WelcomePage";

import "./App.css";

const LoginPage = lazy(() =>
  import("./pages/LoginPage").then((module) => ({
    default: module.LoginPage,
  }))
);

const RegisterPage = lazy(() =>
  import("./pages/RegisterPage").then((module) => ({
    default: module.RegisterPage,
  }))
);

const DashboardLayout = lazy(() =>
  import("./layouts/DashboardLayout").then((module) => ({
    default: module.DashboardLayout,
  }))
);

const DashboardPage = lazy(() =>
  import("./pages/DashboardPage").then((module) => ({
    default: module.DashboardPage,
  }))
);

const TransactionsPage = lazy(() =>
  import("./pages/TransactionsPage").then((module) => ({
    default: module.TransactionsPage,
  }))
);

const CategoriesPage = lazy(() =>
  import("./pages/CategoriesPage").then((module) => ({
    default: module.CategoriesPage,
  }))
);

function App() {
  const { theme } = useTheme();

  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="session-loading">
            <PageLoader />
          </div>
        }
      >
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/" element={<WelcomePage />} />

            <Route
              path="/login"
              element={<LoginPage />}
            />

            <Route
              path="/register"
              element={<RegisterPage />}
            />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route
                path="/dashboard"
                element={<DashboardPage />}
              />

              <Route
                path="/transactions"
                element={<TransactionsPage />}
              />

              <Route
                path="/categories"
                element={<CategoriesPage />}
              />
            </Route>
          </Route>

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </Suspense>

      <Toaster
        theme={theme}
        position="top-right"
        richColors
        closeButton
      />
    </BrowserRouter>
  );
}

export default App;