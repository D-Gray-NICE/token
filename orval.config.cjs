module.exports = {
  apiTypes: {
    input: {
      target: "./packages/api-contract/openapi.yaml",
    },
    output: {
      client: "zod",
      mode: "single",
      target: "./packages/api-types/auth.schemas.ts",
    },
  },
};
