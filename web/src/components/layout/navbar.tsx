import { LogoutButton } from "@/features/auth/logout/components/logout-button";
import { User } from "@/types/auth";
import Image from "next/image";

export function Navbar({ user }: { user: User }) {
  console.log("user: ", user);
  return (
    <header className="flex items-center justify-between border-b px-6 py-3">
      <div className="flex items-center gap-2">
        <Image
          src={user.image}
          alt={user.username}
          width={32}
          height={32}
          className="rounded-full"
        />
        <span className="text-sm font-medium">{user.username}</span>
      </div>
      <LogoutButton />
    </header>
  );
}
