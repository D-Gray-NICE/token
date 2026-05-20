import * as zod from "zod";

export const loginUserBody = zod.object({
  username: zod.string(),
  password: zod.string(),
  auth_method: zod.enum(["ldap", "local"]),
});

export const loginUserResponse = zod.object({
  access_token: zod.string(),
  refresh_token: zod.string(),
  role: zod.string(),
  username: zod.string(),
});

export type LoginUserBody = zod.infer<typeof loginUserBody>;
export type LoginUserResponse = zod.infer<typeof loginUserResponse>;
