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
import { loginUser } from "@/lib/api/auth/login-user";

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

  async function onSubmit(data: LoginUserBody) {
    console.log("Form submitted!", data);
    const res = await loginUser(data);
    console.log("Server response:", res);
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
                value={field.value}
                onValueChange={field.onChange}
                className="flex w-full flex-col gap-3 pt-3 sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="local" id="r2" />
                  <Label htmlFor="r2">Local Account</Label>
                </div>

                <div className="flex items-center gap-3">
                  <RadioGroupItem value="ldap" id="r1" />
                  <Label htmlFor="r1">Active Directory</Label>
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
