import { api } from "./api";

interface HealthResponse {
  status: string;
}

interface DatabaseHealthResponse {
  status: string;
  database: string;
}

export async function getApiHealth(): Promise<HealthResponse> {
  const response = await api.get<HealthResponse>("/health");

  return response.data;
}

export async function getDatabaseHealth(): Promise<DatabaseHealthResponse> {
  const response = await api.get<DatabaseHealthResponse>(
    "/health/database"
  );

  return response.data;
}