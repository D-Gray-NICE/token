import { ApiError } from "../api/api-client";

export function getLoginErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 401 || error.status === 403) {
      return "Invalid username or password.";
    }

    if (error.status >= 500) {
      return "Server error. Please try again later.";
    }

    return error.message;
  }

  return "Unable to log in. Please try again.";
}
