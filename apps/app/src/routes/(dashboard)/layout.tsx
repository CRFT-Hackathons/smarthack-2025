import { authKit } from "@project/auth-kit";
// import { Button } from "@project/ui";
import { createFileRoute, Outlet } from "@tanstack/react-router";

import { ThemeToggle } from "~/components/theme-toggle";

import { auth } from "~/lib/auth";

export const Route = createFileRoute("/(dashboard)")({
  // beforeLoad: () => auth.assertAuthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = Route.useNavigate();
  const ctx = Route.useRouteContext();

  return (
    <div>
      <ThemeToggle />
      {/*<p>user: {ctx.session.user.name}</p>
      <Button
        onClick={() =>
          authKit.sdk.signOut({
            fetchOptions: {
              onSuccess: () => navigate({ to: "/sign-in" }),
            },
          })
        }
      >
        Sign out
      </Button>*/}
      <Outlet />
    </div>
  );
}
