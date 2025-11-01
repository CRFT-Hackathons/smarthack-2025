import { dbEnv } from "@project/db/env";
import * as v from "valibot";

export const authKitEnv = v.intersect([
  dbEnv,
  v.object({
    BETTER_AUTH_SECRET: v.string(),
    BETTER_AUTH_URL: v.pipe(v.string(), v.url()),
    GITHUB_CLIENT_ID: v.string(),
    GITHUB_CLIENT_SECRET: v.string(),
  }),
]);
