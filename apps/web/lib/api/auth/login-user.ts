import {
  loginUserBody,
  LoginUserBody,
  loginUserResponse,
  LoginUserResponse,
} from "../../../../../packages/api-types/auth.schemas";
import { apiClient } from "../api-client";

export async function loginUser(
  body: LoginUserBody,
): Promise<LoginUserResponse> {
  const parsedBody = loginUserBody.parse(body);

  const response = await apiClient<LoginUserResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(parsedBody),
  });

  return loginUserResponse.parse(response);
}
