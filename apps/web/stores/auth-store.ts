import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  LoginUserBody,
  LoginUserResponse,
} from "../../../packages/api-types/auth.schemas";
import { loginUser } from "@/lib/api/auth/login-user";
import { refreshTokenRequest } from "@/lib/api/auth/refresh-token";

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  username: string | null;
  role: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isHydrated: boolean;
  error: string | null;

  login: (body: LoginUserBody) => Promise<LoginUserResponse>;
  logout: () => void;
  clearError: () => void;
  setHydrated: (state: boolean) => void;
  refreshAccessToken: () => Promise<string | null>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      username: null,
      role: null,
      isAuthenticated: false,
      isLoading: false,
      isHydrated: false,
      error: null,

      login: async (body) => {
        set({ isLoading: true, error: null });

        try {
          const user = await loginUser(body);

          set({
            accessToken: user.access_token,
            refreshToken: user.refresh_token,
            username: user.username,
            role: user.role,
            isAuthenticated: true,
            isLoading: false,
          });

          return user;
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Login failed.",
            isLoading: false,
            isAuthenticated: false,
          });

          throw error;
        }
      },

      logout: () => {
        set({
          accessToken: null,
          refreshToken: null,
          username: null,
          role: null,
          isAuthenticated: false,
          error: null,
        });
      },

      clearError: () => {
        set({ error: null });
      },

      setHydrated: (state) => {
        set({ isHydrated: state });
      },

      refreshAccessToken: async () => {
        const refreshToken = get().refreshToken;

        if (!refreshToken) {
          get().logout();
          return null;
        }

        try {
          const response = await refreshTokenRequest({
            refresh_token: refreshToken,
          });

          set({
            accessToken: response.access_token,
            isAuthenticated: true,
          });

          return response.access_token;
        } catch {
          get().logout();
          return null;
        }
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => sessionStorage),

      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },

      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        username: state.username,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
