import { authKitEnv } from "@project/auth-kit/env";
import { dbEnv } from "@project/db/env";
import * as v from "valibot";

const clientSchema = v.object({
  VITE_APP_URL: v.pipe(v.string(), v.url()),
});

const serverSchema = v.intersect([dbEnv, authKitEnv, v.object({})]);

export type env = v.InferOutput<typeof clientSchema> & v.InferOutput<typeof serverSchema>;

export function validate(env: Record<string, unknown>) {
  v.parse(serverSchema, env);
  v.parse(clientSchema, env);
}

const serverEnv = import.meta.env?.SSR ? v.parse(serverSchema, process.env) : {};
const clientEnv = import.meta.env ? v.parse(clientSchema, import.meta.env) : {};

export const env = new Proxy(
  import.meta.env?.SSR ? { ...clientEnv, ...serverEnv } : clientEnv,
  {
    get(target, prop) {
      if (!(prop in serverEnv)) {
        return target[prop as keyof typeof clientEnv];
      }

      if (typeof window !== "undefined") {
        throw new Error(
          `Access to server-only environment variable '${String(prop)}' from client code is not allowed.`,
        );
      }

      return serverEnv[prop as keyof typeof serverEnv];
    },
  },
) as env;
