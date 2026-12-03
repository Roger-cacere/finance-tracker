import { api } from "./api";
import type {
  User,
  LoginCredentials,
  RegisterCredentials,
  TokenResponse,
} from "../types/auth";

export async function registerUser(
  credentials: RegisterCredentials
): Promise<User> {
  const response = await api.post<User>(
    "/users/register",
    credentials
  );

  return response.data;
}

export async function loginUser(
  credentials: LoginCredentials
): Promise<TokenResponse> {
  const response = await api.post<TokenResponse>(
    "/users/login",
    credentials
  );

  return response.data;
}

export async function getCurrentUser(): Promise<User> {
  const response = await api.get<User>("/users/me");

  return response.data;
}