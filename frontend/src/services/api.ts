import axios from "axios";
import { environment } from "../configuration/environment";
import {
  getAccessToken,
  removeAccessToken,
} from "./tokenStorage";

export const api = axios.create({
  baseURL: environment.apiUrl,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((configuration) => {
  const token = getAccessToken();

  if (token) {
    configuration.headers.Authorization = `Bearer ${token}`;
  }

  return configuration;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest =
      error.config?.url === "/users/login";

    if (
      error.response?.status === 401 &&
      !isLoginRequest &&
      getAccessToken()
    ) {
      removeAccessToken();

      window.dispatchEvent(
        new Event("authentication-expired")
      );
    }

    return Promise.reject(error);
  }
);