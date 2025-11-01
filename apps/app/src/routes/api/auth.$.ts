import { authKit } from "@project/auth-kit/server";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => authKit.sdk.handler(request),
      POST: ({ request }) => authKit.sdk.handler(request),
    },
  },
});
