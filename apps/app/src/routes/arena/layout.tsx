import { createFileRoute, Outlet } from "@tanstack/react-router";
import Header from "~/components/header";

export const Route = createFileRoute("/arena")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="min-h-screen bg-cover bg-center bg-fixed bg-no-repeat bg-image-arena">
      <Header />
      <div className="container mx-auto">
        <Outlet />
      </div>
    </div>
  );
}
