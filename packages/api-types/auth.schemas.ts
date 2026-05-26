import * as zod from "zod";

export const loginUserBody = zod.object({
  username: zod.string().min(1, "Username is required."),
  password: zod.string().min(1, "Password is required."),
  auth_method: zod.enum(["ldap", "local"], {
    required_error: "Authentication method is required.",
    invalid_type_error: "Authentication method is invalid.",
  }),
});

export const loginUserResponse = zod.object({
  access_token: zod.string(),
  refresh_token: zod.string(),
  role: zod.string(),
  username: zod.string(),
});

export type LoginUserBody = zod.infer<typeof loginUserBody>;
export type LoginUserResponse = zod.infer<typeof loginUserResponse>;
