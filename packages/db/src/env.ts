import * as v from "valibot";

export const dbEnv = v.variant("DATABASE_CONN_TYPE", [
  v.object({ DATABASE_CONN_TYPE: v.literal("local") }),
  v.object({
    DATABASE_CONN_TYPE: v.literal("remote"),
    DATABASE_URL: v.pipe(v.string(), v.url()),
  }),
]);
