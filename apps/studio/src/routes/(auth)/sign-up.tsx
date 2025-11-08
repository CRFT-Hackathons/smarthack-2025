import { authKit } from "@project/auth-kit";
import { Button, Card, Field, formKit, Heading, Separator, Text } from "@project/ui";
import { field } from "@project/utils";

import { formOptions, revalidateLogic } from "@tanstack/react-form";
import { createFileRoute, Link } from "@tanstack/react-router";
import * as v from "valibot";

import GithubLogo from "~icons/iconoir/github-circle";

export const Route = createFileRoute("/(auth)/sign-up")({
  component: RouteComponent,
});

const Schema = v.object({
  name: field,
  email: authKit.schema.email,
  password: authKit.schema.password,
});

const opts = formOptions({
  defaultValues: {
    name: "",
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
        const res = await authKit.sdk.signUp.email(ctx.value);
        if (!res.error) {
          return;
        }

        return { fields: { name: res.error } };
      },
    },
    onSubmit: () => navigate({ to: "/" }),
  });

  return (
    <form.AppForm>
      <Card.Root className="w-[clamp(16rem,100%,26rem)] py-8">
        <Card.Header className="gap-4">
          <div className="mx-auto aspect-square size-12 rounded-md border border-accent-8 bg-accent-a4 shadow-sm" />

          <Heading
            size="2xl"
            weight="plus"
            className="text-center"
            render={<Card.Title />}
          >
            Welcome to Project!
          </Heading>

          <Button onClick={() => authKit.sdk.signIn.social({ provider: "github" })}>
            <GithubLogo />
            Sign up with Github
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
              <form.AppField name="name">
                {(field) => (
                  <field.Root>
                    <field.Label required>Preffered name</field.Label>
                    <field.Input type="text" />
                  </field.Root>
                )}
              </form.AppField>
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
                    <field.Label required>Password</field.Label>
                    <field.Input
                      type="password"
                      autoComplete="off"
                      className="font-mono"
                    />
                  </field.Root>
                )}
              </form.AppField>

              <form.Submit variant="default" className="mt-4 w-full">
                Sign Up
              </form.Submit>
            </Field.Group>
          </Card.Panel>

          <Separator />

          <Card.Footer className="flex-col gap-2">
            <Text size="sm" className="space-x-2">
              <span>Already have an account?</span>
              <Button size="xs" render={<Link to="/sign-in" />}>
                Sign in
              </Button>
            </Text>
          </Card.Footer>
        </form.Root>
      </Card.Root>
    </form.AppForm>
  );
}
