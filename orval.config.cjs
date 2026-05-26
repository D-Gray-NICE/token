module.exports = {
  apiTypes: {
    input: {
      target: "./packages/api-contract/dist/openapi.bundle.yaml",
    },
    output: {
      client: "zod",
      mode: "single",
      target: "./packages/api-types/auth.schemas.ts",
    },
  },
};
