import { useAuthStore } from "@/stores/auth-store";
import { apiClient } from "./api-client";

type AuthClientOptions = RequestInit;

export async function authApiClient<T>(
  endpoint: string,
  options: AuthClientOptions = {},
): Promise<T> {
  const token = useAuthStore.getState().accessToken;

  if (!token) {
    throw new Error("No access token found.");
  }

  return apiClient<T>(endpoint, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
}
