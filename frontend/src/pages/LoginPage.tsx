import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn } from "lucide-react";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { AuthLayout } from "../layouts/AuthLayout";
import { FormField } from "../components/FormField";
import { Button } from "../components/Button";
import { useAuth } from "../hooks/useAuth";
import {
  loginSchema,
  type LoginFormData,
} from "../schemas/authSchema";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginFormData) {
    try {
      await login(data);

      toast.success("¡Bienvenido a Finance Tracker!");

      navigate("/dashboard", { replace: true });
    } catch (error) {
      if (
        isAxiosError(error) &&
        error.response?.status === 401
      ) {
        toast.error("Correo o contraseña incorrectos");
      } else {
        toast.error(
          "No pudimos iniciar sesión. Intentá nuevamente."
        );
      }
    }
  }

  return (
    <AuthLayout>
      <div className="auth-heading">
        <div className="auth-icon">
          <LogIn size={28} />
        </div>

        <h1>¡Bienvenido de nuevo!</h1>
        <p>Ingresá a tu cuenta para continuar.</p>
      </div>

      <form
        className="auth-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <FormField
          label="Correo electrónico"
          type="email"
          placeholder="correo@ejemplo.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />

        <FormField
          label="Contraseña"
          type="password"
          placeholder="Tu contraseña"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />

        <Button
          type="submit"
          isLoading={isSubmitting}
        >
          Iniciar sesión
        </Button>
      </form>

      <p className="auth-switch">
        ¿Todavía no tenés cuenta?{" "}
        <Link to="/register">Registrate</Link>
      </p>
    </AuthLayout>
  );
}