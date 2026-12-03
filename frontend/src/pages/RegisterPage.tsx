import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { AuthLayout } from "../layouts/AuthLayout";
import { FormField } from "../components/FormField";
import { Button } from "../components/Button";
import { registerUser } from "../services/authService";
import {
  registerSchema,
  type RegisterFormData,
} from "../schemas/authSchema";

export function RegisterPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: RegisterFormData) {
    try {
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      toast.success(
        "Cuenta creada correctamente. Ya podés iniciar sesión."
      );

      navigate("/login", { replace: true });
    } catch (error) {
      if (
        isAxiosError(error) &&
        error.response?.status === 409
      ) {
        toast.error("El correo electrónico ya está registrado");
      } else {
        toast.error(
          "No pudimos crear tu cuenta. Intentá nuevamente."
        );
      }
    }
  }

  return (
    <AuthLayout>
      <div className="auth-heading">
        <div className="auth-icon">
          <UserPlus size={28} />
        </div>

        <h1>Creá tu cuenta</h1>
        <p>Comenzá a organizar tus finanzas personales.</p>
      </div>

      <form
        className="auth-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <FormField
          label="Nombre completo"
          placeholder="Tu nombre"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />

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
          placeholder="Mínimo 8 caracteres"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />

        <FormField
          label="Confirmar contraseña"
          type="password"
          placeholder="Repetí tu contraseña"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button
          type="submit"
          isLoading={isSubmitting}
        >
          Crear cuenta
        </Button>
      </form>

      <p className="auth-switch">
        ¿Ya tenés una cuenta?{" "}
        <Link to="/login">Iniciá sesión</Link>
      </p>
    </AuthLayout>
  );
}