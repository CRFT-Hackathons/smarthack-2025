import { drizzle } from "drizzle-orm/postgres-js";
import * as v from "valibot";

import { dbEnv } from "./env";
import * as schema from "./schema";

const env = v.parse(dbEnv, process.env);

export function connection() {
  if (env.DATABASE_CONN_TYPE === "local") {
    return {
      url: "postgres://neon:npg@localhost:5432/proj",
      sslConfig: { rejectUnauthorized: false },
    } as const;
  }

  return {
    url: env.DATABASE_URL,
  } as const;
}

export const db = drizzle({
  connection: connection(),
  logger: {
    logQuery: (query, params) => console.info(`[DB Query] ${query} ${params}`),
  },
  casing: "snake_case",
  schema,
});
