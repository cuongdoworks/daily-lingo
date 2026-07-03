"use server";

import { redirect } from "next/navigation";
import { loginSchema } from "./schema";
import { LoginFormState } from "./types";
import { authService } from "@/services/auth.service";
import { setSession } from "@/lib/session";
import { FetchError } from "@/utils/fetch-client";
import { ROUTES } from "@/constants/routes";

export async function loginAction(
  _prevState: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  const raw = {
    username: formData.get("username"),
    password: formData.get("password"),
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  try {
    const data = await authService.login(parsed.data);
    await setSession(data.accessToken, data.refreshToken);
  } catch (err) {
    const message =
      err instanceof FetchError ? err.message : "Đăng nhập thất bại";
    return { errors: { root: message } };
  }

  redirect(ROUTES.DASHBOARD);
}
