import { icons } from "@project/theme";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(async (cfg) => {
  const env = loadEnv(cfg.mode, process.cwd(), "");
  await import("./src/lib/env").then((it) => it.validate(env));

  return {
    server: { port: 8080 },
    plugins: [
      tsConfigPaths(),
      tanstackStart(),
      react(),
      icons({ compiler: "jsx", jsx: "react" }),
      tailwindcss(),
    ],
  };
});
