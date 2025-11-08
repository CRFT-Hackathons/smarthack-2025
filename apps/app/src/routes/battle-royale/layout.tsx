import { createFileRoute, Outlet } from "@tanstack/react-router";
import Header from "~/components/header";
import { ThemeSelector } from "~/components/theme-toggle";

export const Route = createFileRoute("/battle-royale")({
  component: RouteComponent,
});

function RouteComponent() {

  return (
    <div className="min-h-screen bg-cover bg-center bg-fixed bg-no-repeat bg-image">
      <Header />
      <ThemeSelector />
      <div className="max-w-7xl p-8 md:p-0 container mx-auto mt-4">
        <Outlet />
      </div>
    </div>
  );
}
