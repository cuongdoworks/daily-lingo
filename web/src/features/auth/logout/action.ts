"use server";

import { redirect } from "next/navigation";
import { clearSession } from "@/lib/session";
import { ROUTES } from "@/constants/routes";

export async function logoutAction() {
  await clearSession();
  redirect(ROUTES.LOGIN);
}
