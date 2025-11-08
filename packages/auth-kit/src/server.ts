import { db, schema } from "@project/db";
import { type BetterAuthOptions, betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { passkey } from "better-auth/plugins/passkey";
import { reactStartCookies } from "better-auth/react-start";
import * as v from "valibot";

import { authKitEnv } from "./env";

const env = v.parse(authKitEnv, process.env);

export const sdk = betterAuth<BetterAuthOptions>({
  database: drizzleAdapter(db, {
    provider: "pg",

    schema: schema,
  }),

  plugins: [passkey(), reactStartCookies()],

  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
    },
  },

  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },

  emailAndPassword: {
    enabled: true,
  },

  trustedOrigins: [
    "https://studio.project.localhost",
    "https://app.project.localhost",
    "http://localhost:8080",
    "http://localhost:8081",
    "http://localhost",
  ],
});

export * as authKit from "./server";
