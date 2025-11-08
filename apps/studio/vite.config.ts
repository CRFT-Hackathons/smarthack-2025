import { icons } from "@project/theme";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(async (cfg) => {
  const env = loadEnv(cfg.mode, process.cwd(), "");

  if (process.env["SKIP_ENV_VALIDATION"] !== "true") {
    await import("./src/lib/env").then((it) => {
      console.log("Validating environment variables...");
      it.validate(env);
    });
  } else {
    console.log("--> Skipping environment variable validation during build.");
  }

  return {
    server: { port: 8081 },
    plugins: [
      devtools({
        eventBusConfig: { debug: false, port: 42070 },
        enhancedLogs: { enabled: true },
      }),
      tsConfigPaths(),
      tanstackStart({ router: { routeToken: "layout" } }),
      nitro({ config: { preset: "node-server" } }),
      react(),
      icons(),
      tailwindcss(),
    ],
  };
});
