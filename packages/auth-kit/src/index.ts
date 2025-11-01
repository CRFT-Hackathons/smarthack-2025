import type { BetterAuthClientOptions } from "better-auth";
import { passkeyClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export * as authKit from "./index";
export * as schema from "./schemas";

const options = {
  plugins: [passkeyClient()],
} satisfies BetterAuthClientOptions;

export const sdk: ReturnType<typeof createAuthClient<typeof options>> =
  createAuthClient(options);
