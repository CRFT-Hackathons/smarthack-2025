import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(dashboard)/lessons/add")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/(dashboard)/lessons/add"!</div>;
}
