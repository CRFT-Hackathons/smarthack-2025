import { authKit } from "@project/auth-kit";
import { Button, Card, Field, formKit, Heading, Separator, Text } from "@project/ui";
import { formOptions, revalidateLogic } from "@tanstack/react-form";
import { createFileRoute, Link } from "@tanstack/react-router";
import * as v from "valibot";

import FingerprintCircle from "~icons/iconoir/fingerprint-circle";
import GithubLogo from "~icons/iconoir/github-circle";

export const Route = createFileRoute("/(auth)/sign-in")({
  component: RouteComponent,
});

const Schema = v.object({
  email: authKit.schema.email,
  password: authKit.schema.password,
});

const opts = formOptions({
  defaultValues: {
    email: "",
    password: "",
  } satisfies v.InferInput<typeof Schema>,
  validationLogic: revalidateLogic(),
  validators: { onDynamic: Schema },
});

function RouteComponent() {
  const navigate = Route.useNavigate();

  const form = formKit.use({
    ...opts,
    validators: {
      ...opts.validators,
      onSubmitAsync: async (ctx) => {
        const res = await authKit.sdk.signIn.email(ctx.value);
        if (!res.error) {
          return;
        }

        return { fields: { email: res.error } };
      },
    },
    onSubmit: () => navigate({ to: "/" }),
  });

  return (
    <form.AppForm>
      <Card.Root className="w-[clamp(16rem,100%,26rem)]">
        <Card.Header className="gap-4">
          <div className="mx-auto aspect-square size-12 rounded-md border border-accent-8 bg-accent-a4 shadow-sm" />

          <Heading
            size="2xl"
            weight="plus"
            className="text-center"
            render={<Card.Title />}
          >
            Welcome back!
          </Heading>

          <Button onClick={() => authKit.sdk.signIn.social({ provider: "github" })}>
            <GithubLogo />
            Sign in with Github
          </Button>

          <Button
            onClick={() =>
              authKit.sdk.signIn.passkey({
                fetchOptions: { onSuccess: () => navigate({ to: "/" }) },
              })
            }
          >
            <FingerprintCircle />
            Sign in with Passkey
          </Button>
        </Card.Header>

        <div className="relative mx-6">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t" />
          </div>

          <div className="relative flex justify-center">
            <Text size="xs" className="bg-card px-2">
              OR
            </Text>
          </div>
        </div>

        <form.Root>
          <Card.Panel>
            <Field.Group className="gap-4">
              <form.AppField name="email">
                {(field) => (
                  <field.Root>
                    <field.Label required>Email</field.Label>
                    <field.Input type="email" autoComplete="email webauthn" />
                  </field.Root>
                )}
              </form.AppField>

              <form.AppField name="password">
                {(field) => (
                  <field.Root>
                    <div className="flex items-baseline justify-between">
                      <field.Label required>Password</field.Label>
                      <Button
                        size="xs"
                        variant="ghost"
                        render={<Link to="/forgot-password" />}
                      >
                        Forgot password?
                      </Button>
                    </div>
                    <field.Input
                      type="password"
                      autoComplete="off"
                      className="font-mono"
                    />
                  </field.Root>
                )}
              </form.AppField>

              <form.Submit variant="default" className="mt-4 w-full">
                Sign in
              </form.Submit>
            </Field.Group>
          </Card.Panel>

          <Separator />

          <Card.Footer className="flex-col gap-2">
            <Text size="sm" className="space-x-2">
              <span>New to Project?</span>
              <Button size="xs" render={<Link to="/sign-up" />}>
                Signup
              </Button>
            </Text>
          </Card.Footer>
        </form.Root>
      </Card.Root>
    </form.AppForm>
  );
}
