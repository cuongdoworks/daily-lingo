import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4">
      <p>Click to change theme</p>
      <ThemeToggle />

      <Link href="/login">
        <Button>Login</Button>
      </Link>
    </div>
  );
}
