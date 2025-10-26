import {
  Autocomplete,
  Button,
  Card,
  Checkbox,
  Combobox,
  DataList,
  Field,
  Frame,
  Radio,
  Select,
  formKit,
} from "@project/ui";
import { formOptions, revalidateLogic } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import * as v from "valibot";

export const Route = createFileRoute("/forms")({
  component: RouteComponent,
});

const items = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
  { label: "Grape", value: "grape" },
  { label: "Strawberry", value: "strawberry" },
  { label: "Mango", value: "mango" },
  { label: "Pineapple", value: "pineapple" },
  { label: "Kiwi", value: "kiwi" },
  { label: "Peach", value: "peach" },
  { label: "Pear", value: "pear" },
];
// const items = {
//   apple: { label: "Apple", value: "apple" },
//   banana: { label: "Banana", value: "banana" },
//   orange: { label: "Orange", value: "orange" },
//   grape: { label: "Grape", value: "grape" },
//   strawberry: { label: "Strawberry", value: "strawberry" },
//   mango: { label: "Mango", value: "mango" },
//   pineapple: { label: "Pineapple", value: "pineapple" },
//   kiwi: { label: "Kiwi", value: "kiwi" },
//   peach: { label: "Peach", value: "peach" },
//   pear: { label: "Pear", value: "pear" },
// };

const countries = [
  // { label: "Select a country", value: null },
  { label: "United States", value: "us" },
  { label: "United Kingdom", value: "uk" },
  { label: "Canada", value: "ca" },
  { label: "Australia", value: "au" },
];

const frameworks = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Svelte", value: "svelte" },
];

const Schema = v.object({
  name: v.pipe(v.string(), v.nonEmpty()),
  email: v.pipe(v.string(), v.email()),
  password: v.pipe(
    v.string(),
    v.pipe(
      v.string(),
      v.nonEmpty("Please enter a password."),
      v.minLength(8, "Password must be at least 8 characters long."),
      v.regex(/[a-z]/, "Password must contain a lowercase letter (a-z)."),
      v.regex(/[A-Z]/, "Password must contain an uppercase letter (A-Z)."),
      v.regex(/[0-9]/, "Password must contain a number (0-9)."),
      v.regex(/[\W_]/, "Password must contain a special character (e.g., !, @, #, ?)."),
    ),
  ),
  // fruitAutocomplete: v.pipe(v.string(), v.picklist(items.map((it) => it.label))),
  // fruitCombobox: v.pipe(
  //   v.nullable(v.object({ label: v.string(), value: v.string() })),
  //   v.nonNullable(v.object({ label: v.string(), value: v.string() })),
  // ),
  // fruitComboboxMultiple: v.pipe(
  //   v.array(v.object({ label: v.string(), value: v.string() })),
  //   v.minLength(1),
  // ),
  // bio: v.pipe(v.string(), v.nonEmpty()),
  // country: v.pipe(
  //   v.nonNullable(v.string(), "Please fill out this field."),
  //   v.picklist(countries.map((it) => it.value)),
  // ),
  // termsAndConditions: v.pipe(v.boolean(), v.value(true)),
  // frameworks: v.pipe(
  //   v.array(v.picklist(frameworks.map((it) => it.value))),
  //   v.minLength(1),
  // ),
  // framework: v.pipe(v.picklist(frameworks.map((it) => it.value)), v.value("vue")),
  twoFA: v.pipe(v.boolean(), v.value(true)),
});

const opts = formOptions({
  defaultValues: {
    name: "",
    email: "",
    password: "",
    // fruitAutocomplete: "",
    // fruitCombobox: null as { value: string; label: string } | null,
    // fruitComboboxMultiple: [] as Array<{ value: string; label: string }>,
    // bio: "",
    // country: "",
    // termsAndConditions: false as boolean,
    // frameworks: [] as string[],
    // framework: frameworks[0]!.value,
    twoFA: false as boolean,
  } satisfies v.InferInput<typeof Schema>,
  validationLogic: revalidateLogic(),
  validators: { onDynamic: Schema },
});

function RouteComponent() {
  const form = formKit.use({
    ...opts,
    onSubmit: (it) => console.log({ formSubmission: it.value }),
  });

  return (
    <div className="p-12">
      <Card.Root>
        <Card.Panel className="flex flex-col gap-12 p-12">
          <Frame.Root className="max-w-xl">
            <Frame.Header>
              <Frame.Title>Forms</Frame.Title>
              <Frame.Description>Smth</Frame.Description>
            </Frame.Header>

            <Frame.Panel>
              <form.AppForm>
                <form.Root>
                  <Field.Group>
                    <form.AppField name="name">
                      {(field) => (
                        <field.Root orientation="responsive" showErrors={false}>
                          <Field.Content>
                            <field.Label required>Name</field.Label>
                            <Field.Description>
                              You can write your message here. Keep it short, preferably
                              under 100 characters.
                            </Field.Description>

                            <field.Error />
                          </Field.Content>

                          <field.Input />
                        </field.Root>
                      )}
                    </form.AppField>

                    <form.AppField name="email">
                      {(field) => (
                        <field.Root orientation="responsive" showErrors={false}>
                          <Field.Content>
                            <field.Label required>Email</field.Label>
                            <field.Error />
                          </Field.Content>

                          <field.Input type="email" />
                        </field.Root>
                      )}
                    </form.AppField>

                    <form.AppField name="password">
                      {(field) => (
                        <field.Root orientation="responsive" showErrors={false}>
                          <Field.Content>
                            <field.Label required>Password</field.Label>
                            <field.Error />
                          </Field.Content>
                          <field.Input type="password" />
                        </field.Root>
                      )}
                    </form.AppField>
                    <form.AppField name="twoFA">
                      {(field) => (
                        <field.Root>
                          <Field.Card>
                            <Field.Root orientation="horizontal">
                              <Field.Content>
                                <field.Label>Multi-factor authentication</field.Label>
                                <Field.Description>
                                  Enable multi-factor authentication to secure your
                                  account.
                                </Field.Description>
                              </Field.Content>

                              <field.Switch />
                            </Field.Root>
                          </Field.Card>
                        </field.Root>
                      )}
                    </form.AppField>
                  </Field.Group>

                  {/*<form.AppField
                    name="fruitAutocomplete"
                    listeners={{ onChange: console.debug }}
                  >
                    {(field) => (
                      <field.Root>
                        <field.Label required>Fruits</field.Label>

                        <field.Autocomplete items={items}>
                          <Autocomplete.Input
                            placeholder="Search items…"
                            aria-label="Search items"
                          />
                          <Autocomplete.Popup>
                            <Autocomplete.Empty>No items found.</Autocomplete.Empty>
                            <Autocomplete.List>
                              {(item) => (
                                <Autocomplete.Item key={item.value} value={item}>
                                  {item.label}
                                </Autocomplete.Item>
                              )}
                            </Autocomplete.List>
                          </Autocomplete.Popup>
                        </field.Autocomplete>
                      </field.Root>
                    )}
                  </form.AppField>

                  <form.AppField
                    name="fruitCombobox"
                    listeners={{ onChange: console.debug }}
                  >
                    {(field) => (
                      <field.Root>
                        <field.Label required>Fruits</field.Label>

                        <field.Combobox items={items}>
                          <Combobox.Input
                            placeholder="Select an item..."
                            aria-label="Select an item"
                          />
                          <Combobox.Popup>
                            <Combobox.Empty>No results found.</Combobox.Empty>
                            <Combobox.List>
                              {(item) => (
                                <Combobox.Item key={item.value} value={item}>
                                  {item.label}
                                </Combobox.Item>
                              )}
                            </Combobox.List>
                          </Combobox.Popup>
                        </field.Combobox>
                      </field.Root>
                    )}
                  </form.AppField>

                  <form.AppField
                    name="fruitComboboxMultiple"
                    listeners={{ onChange: console.debug }}
                  >
                    {(field) => (
                      <field.Root>
                        <field.Label required>Fruits</field.Label>

                        <field.Combobox items={items} multiple>
                          <Combobox.Chips>
                            <Combobox.Value>
                              {(values) => (
                                <>
                                  {values?.map((value) => (
                                    <Combobox.Chip
                                      key={value.value}
                                      aria-label={value.label}
                                    >
                                      {value.label}
                                    </Combobox.Chip>
                                  ))}
                                  <Combobox.Input
                                    placeholder={
                                      values.length > 0 ? undefined : "Select items…"
                                    }
                                    aria-label="Select items"
                                  />
                                </>
                              )}
                            </Combobox.Value>
                          </Combobox.Chips>
                          <Combobox.Popup>
                            <Combobox.Empty>No items found.</Combobox.Empty>
                            <Combobox.List>
                              {(item) => (
                                <Combobox.Item key={item.value} value={item}>
                                  {item.label}
                                </Combobox.Item>
                              )}
                            </Combobox.List>
                          </Combobox.Popup>
                        </field.Combobox>
                      </field.Root>
                    )}
                  </form.AppField>*/}

                  {/*<form.AppField name="bio">
                    {(field) => (
                      <field.Root>
                        <field.Label required>Bio</field.Label>
                        <field.Textarea />
                      </field.Root>
                    )}
                  </form.AppField>

                  <form.AppField name="country">
                    {(field) => (
                      <field.Root>
                        <field.Label required>Country</field.Label>

                        <field.Select items={countries}>
                          <Select.Trigger>
                            <Select.Value />
                          </Select.Trigger>
                          <Select.Popup>
                            <Select.Item value={null}>Select a country</Select.Item>

                            {countries.map(({ label, value }) => (
                              <Select.Item key={value} value={value}>
                                {label}
                              </Select.Item>
                            ))}
                          </Select.Popup>
                        </field.Select>
                      </field.Root>
                    )}
                  </form.AppField>

                  <form.AppField name="termsAndConditions">
                    {(field) => (
                      <field.Root>
                        <Field.Card>
                          <Field.Root orientation="horizontal">
                            <field.Checkbox />
                            <Field.Content>
                              <Field.Title>Accept terms and conditions</Field.Title>
                              <Field.Description>
                                Accept terms and conditions
                              </Field.Description>
                            </Field.Content>
                          </Field.Root>
                        </Field.Card>
                      </field.Root>
                    )}
                  </form.AppField>

                  <form.AppField name="frameworks">
                    {(field) => (
                      <field.Root>
                        <field.CheckboxGroup>
                          {frameworks.map((fr) => (
                            <Field.Root key={fr.value} orientation="horizontal">
                              <Field.Label htmlFor={fr.value} key={fr.value}>
                                <Checkbox.Item id={fr.value} value={fr.value} />
                                {fr.label}
                              </Field.Label>
                            </Field.Root>
                          ))}
                        </field.CheckboxGroup>
                      </field.Root>
                    )}
                  </form.AppField>

                  <form.AppField name="framework" listeners={{ onChange: console.debug }}>
                    {(field) => (
                      <field.Root>
                        <field.RadioGroup>
                          {frameworks.map((it) => (
                            <Field.Card key={it.value}>
                              <Field.Root orientation="horizontal">
                                <Field.Content>
                                  <Field.Title>{it.label}</Field.Title>
                                  <Field.Description>Description</Field.Description>
                                </Field.Content>

                                <Radio.Item value={it.value} />
                              </Field.Root>
                            </Field.Card>
                          ))}
                        </field.RadioGroup>
                      </field.Root>
                    )}
                  </form.AppField>

                  */}
                  <form.Submit className="w-full" variant="default">
                    Submit
                  </form.Submit>
                </form.Root>
              </form.AppForm>
            </Frame.Panel>
          </Frame.Root>
        </Card.Panel>
      </Card.Root>
    </div>
  );
}
