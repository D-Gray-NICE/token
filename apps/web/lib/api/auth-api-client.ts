import { useAuthStore } from "@/stores/auth-store";
import { apiClient, ApiError } from "./api-client";

type AuthClientOptions = RequestInit;

export async function authApiClient<T>(
  endpoint: string,
  options: AuthClientOptions = {},
): Promise<T> {
  const token = useAuthStore.getState().accessToken;

  if (!token) {
    throw new Error("No access token found.");
  }

  try {
    return await apiClient<T>(endpoint, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) {
      throw error;
    }

    const newToken = await useAuthStore.getState().refreshAccessToken();

    if (!newToken) {
      throw error;
    }

    return await apiClient<T>(endpoint, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      },
    });
  }
}
