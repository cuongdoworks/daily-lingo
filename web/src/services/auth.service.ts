import { TOKEN_EXPIRES_IN_MINS } from "@/constants/auth";
import { DUMMYJSON_BASE_URL } from "@/constants/enpoint";
import { LoginResponse, User } from "@/types/auth";
import { fetchClient } from "@/utils/fetch-client";

interface LoginPayload {
  username: string;
  password: string;
}

export const authService = {
  login: (payload: LoginPayload) =>
    fetchClient<LoginResponse>(`${DUMMYJSON_BASE_URL}/auth/login`, {
      method: "POST",
      body: JSON.stringify({
        ...payload,
        expiresInMins: TOKEN_EXPIRES_IN_MINS,
      }),
    }),

  getMe: (accessToken: string) =>
    fetchClient<User>(`${DUMMYJSON_BASE_URL}/auth/me`, {
      method: "GET",
      headers: { Authorization: `Bearer ${accessToken}` },
    }),

  refreshToken: (refreshToken: string) =>
    fetchClient<{ accessToken: string; refreshToken: string }>(
      `${DUMMYJSON_BASE_URL}/auth/refresh`,
      {
        method: "POST",
        body: JSON.stringify({
          refreshToken,
          expiresInMins: TOKEN_EXPIRES_IN_MINS,
        }),
      },
    ),
};
