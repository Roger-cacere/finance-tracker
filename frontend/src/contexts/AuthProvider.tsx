import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { AuthContext } from "./AuthContext";
import {
  getCurrentUser,
  loginUser,
} from "../services/authService";
import {
  getAccessToken,
  saveAccessToken,
  removeAccessToken,
} from "../services/tokenStorage";
import type {
  User,
  LoginCredentials,
} from "../types/auth";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(
    () => Boolean(getAccessToken())
  );

  useEffect(() => {
    let isActive = true;

    async function restoreSession() {
      if (!getAccessToken()) {
        return;
      }

      try {
        const currentUser = await getCurrentUser();

        if (isActive) {
          setUser(currentUser);
        }
      } catch {
        if (isActive) {
          removeAccessToken();
          setUser(null);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    function handleExpiredSession() {
      setUser(null);
      setIsLoading(false);
      toast.error("Tu sesión expiró. Iniciá sesión nuevamente.");
    }

    window.addEventListener(
      "authentication-expired",
      handleExpiredSession
    );

    void restoreSession();

    return () => {
      isActive = false;

      window.removeEventListener(
        "authentication-expired",
        handleExpiredSession
      );
    };
  }, []);

  async function login(credentials: LoginCredentials) {
    const tokenResponse = await loginUser(credentials);

    saveAccessToken(tokenResponse.access_token);

    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      removeAccessToken();
      setUser(null);
      throw error;
    }
  }

  function logout() {
    removeAccessToken();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}