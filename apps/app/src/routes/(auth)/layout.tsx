import { createFileRoute, Outlet } from "@tanstack/react-router";

import { ThemeToggle } from "~/components/theme-toggle";
import { auth } from "~/lib/auth";

import layout from "./layout.css?url";

export const Route = createFileRoute("/(auth)")({
  beforeLoad: () => auth.assertUnauthenticated(),

  head: () => ({
    links: [{ rel: "stylesheet", href: layout }],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="root">
      <header>
        <ThemeToggle />
      </header>

      <div className="content">
        <Outlet />
      </div>
    </main>
  );
}
