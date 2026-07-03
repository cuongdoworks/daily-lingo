import { redirect } from "next/navigation";
import { getAccessToken } from "@/lib/session";
import { authService } from "@/services/auth.service";
import { ROUTES } from "@/constants/routes";
import { Navbar } from "@/components/layout/navbar";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = await getAccessToken();
  if (!token) redirect(ROUTES.LOGIN);

  let user;
  try {
    user = await authService.getMe(token);
  } catch {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div>
      <Navbar user={user} />
      <main className="p-6">{children}</main>
    </div>
  );
}
