import { Outlet, createFileRoute } from "@tanstack/react-router";
import Header from "~/components/header";

export const Route = createFileRoute("/shop")({
  component: LayoutComponent,
});

function LayoutComponent() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
