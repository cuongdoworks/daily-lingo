"use client";

import { useActionState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";

import { loginAction } from "../action";
import type { LoginFormState } from "../types";

const initialState: LoginFormState = {};

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center justify-between gap-8">
              <p> Login to your account </p>
              <ThemeToggle />
            </div>
          </CardTitle>
          <CardDescription>
            Enter your username and password to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction}>
            <FieldGroup>
              <Field data-invalid={!!state.errors?.username?.length}>
                <FieldLabel htmlFor="username">Tên đăng nhập</FieldLabel>
                <Input
                  id="username"
                  name="username"
                  placeholder="username"
                  disabled={isPending}
                  aria-invalid={!!state.errors?.username?.length}
                  autoComplete="username"
                />
                {state.errors?.username && (
                  <FieldError>{state.errors.username[0]}</FieldError>
                )}
              </Field>

              <Field data-invalid={!!state.errors?.password?.length}>
                <FieldLabel htmlFor="password">Mật khẩu</FieldLabel>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="password"
                  disabled={isPending}
                  aria-invalid={!!state.errors?.password?.length}
                  autoComplete="current-password"
                />
                {state.errors?.password && (
                  <FieldError>{state.errors.password[0]}</FieldError>
                )}
              </Field>
              {/* {state.errors?.root && (
                <FieldError>{state.errors.root}</FieldError>
              )} */}
              <Field>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Logging in..." : "Login"}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
