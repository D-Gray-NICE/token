import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config({ path: ".env.test" });

export default defineConfig({
  testDir: "./ui",

  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL,
    headless: true,
  },
});
