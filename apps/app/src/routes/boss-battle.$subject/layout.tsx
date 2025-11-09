import { authKit } from "@project/auth-kit";
// import { Button } from "@project/ui";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import React from "react";
import Header from "~/components/header";

import { ThemeSelector, ThemeToggle } from "~/components/theme-toggle";

import { auth } from "~/lib/auth";

export const Route = createFileRoute("/boss-battle/$subject")({
  // beforeLoad: () => auth.assertAuthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = Route.useNavigate();
  const ctx = Route.useRouteContext();

  return (
    <div className="min-h-screen bg-cover bg-center bg-fixed bg-no-repeat bg-image">
      <Header />
      <div className="max-w-7xl p-8 md:p-0 container mx-auto -mt-4">
        <Outlet />
      </div>
    </div>
  );
}
