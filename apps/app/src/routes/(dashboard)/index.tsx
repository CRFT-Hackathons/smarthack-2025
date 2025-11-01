import { authKit } from "@project/auth-kit";
import { Button } from "@project/ui";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(dashboard)/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/(dashboard)/"!
      <Button onClick={() => authKit.sdk.passkey.addPasskey()}>add passkey</Button>
    </div>
  );
}
