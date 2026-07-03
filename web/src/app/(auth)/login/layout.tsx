import { getAccessToken } from "@/lib/session";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = await getAccessToken();
  if (token) redirect(ROUTES.DASHBOARD);

  return <>{children}</>;
}
