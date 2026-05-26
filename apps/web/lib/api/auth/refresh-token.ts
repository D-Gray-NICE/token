import { apiClient } from "../api-client";

type RefreshTokenBody = {
  refresh_token: string;
};

type RefreshTokenResponse = {
  access_token: string;
};

export function refreshTokenRequest(body: RefreshTokenBody) {
  return apiClient<RefreshTokenResponse>("/auth/refresh", {
    method: "POST",
    body: JSON.stringify(body),
  });
}
