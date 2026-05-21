"use client";

import Button from "../ui/button";
import { Controller, useForm } from "react-hook-form";
import Form from "../ui/form";
import Divider from "../ui/divider";
import InputOrTextarea from "../ui/input-or-textarea";
import {
  loginUserBody,
  type LoginUserBody,
} from "../../../../packages/api-types/auth.schemas";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { toast } from "sonner";
import { getLoginErrorMessage } from "@/lib/utils/get-login-error-message";
import { error } from "console";
import { sleep } from "@/lib/utils/sleep";

export default function LoginForm() {
  const form = useForm<LoginUserBody>({
    resolver: zodResolver(loginUserBody),
    defaultValues: {
      username: "",
      password: "",
      auth_method: "local",
    },
  });

  const {
    register,
    control,
    formState: { isSubmitting, errors },
  } = form;

  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  async function onSubmit(data: LoginUserBody) {
    const loginPromise = login(data);

    await sleep(2);

    toast.promise(loginPromise, {
      loading: "Logging in...",
      success: (user) => `${user.username} logged in successfully!`,
      error: (error) => getLoginErrorMessage(error),
    });

    await loginPromise;

    await sleep(2);

    router.push("/dashboard");
  }

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="w-full max-w-96">
        <Form form={form} onSubmit={onSubmit}>
          <InputOrTextarea
            label="Username:"
            placeholder="Enter your username..."
            error={!!errors.username}
            {...register("username")}
          />

          <InputOrTextarea
            label="Password:"
            placeholder="Enter your password..."
            type="password"
            error={!!errors.password}
            {...register("password")}
          />

          <Controller
            name="auth_method"
            control={control}
            render={({ field }) => (
              <RadioGroup
                name={field.name}
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value as LoginUserBody["auth_method"]);
                }}
                className="flex w-full flex-col gap-3 pt-3 sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="local" id="auth-local" />
                  <Label htmlFor="auth-local">Local Account</Label>
                </div>

                <div className="flex items-center gap-3">
                  <RadioGroupItem value="ldap" id="auth-ldap" />
                  <Label htmlFor="auth-ldap">Active Directory</Label>
                </div>
              </RadioGroup>
            )}
          />

          <Divider />

          <Button type="submit" disabled={isSubmitting} className="mt-5 w-full">
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>

          <p className="mt-2 text-xs text-black/60">
            *NICE Token is linked to your active directory or your local account
            credentials. Contact your NICE System Administrator if you do not
            have active directory or local access.
          </p>
        </Form>
      </div>
    </div>
  );
}
