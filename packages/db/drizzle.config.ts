import { defineConfig } from "drizzle-kit";
import { connection } from "./src";

export default defineConfig({
  verbose: true,
  schema: "./src/schema/index.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: connection().url,
  },
});
