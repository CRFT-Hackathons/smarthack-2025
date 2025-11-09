import { Button, Chip, Combobox, InputGroup, Table } from "@project/ui";
import { createFileRoute, Link } from "@tanstack/react-router";

import ArrowRight from "~icons/iconoir/nav-arrow-right";
import Search from "~icons/iconoir/search";

export const Route = createFileRoute("/(dashboard)/classes/")({
  component: RouteComponent,
});

const classesData = [
  {
    id: "C001",
    name: "Algebra I",
    subject: "Mathematics",
    grade: "Grade 10",
  },
  {
    id: "C002",
    name: "World History",
    subject: "History",
    grade: "Grade 8",
  },
  {
    id: "C003",
    name: "Physics Fundamentals",
    subject: "Physics",
    grade: "Grade 11",
  },
  {
    id: "C004",
    name: "Biology Basics",
    subject: "Biology",
    grade: "Grade 9",
  },
  {
    id: "C005",
    name: "Chemistry Lab",
    subject: "Chemistry",
    grade: "Grade 11",
  },
  {
    id: "C006",
    name: "Spanish Language",
    subject: "Spanish",
    grade: "Grade 9",
  },
  {
    id: "C007",
    name: "Computer Science Principles",
    subject: "Computer Science",
    grade: "Grade 12",
  },
  {
    id: "C008",
    name: "Art Studio",
    subject: "Art",
    grade: "Grade 8",
  },
  {
    id: "C009",
    name: "English Literature",
    subject: "English",
    grade: "Grade 10",
  },
  {
    id: "C010",
    name: "French Language",
    subject: "French",
    grade: "Grade 11",
  },
  {
    id: "C011",
    name: "Geometry",
    subject: "Mathematics",
    grade: "Grade 9",
  },
  {
    id: "C012",
    name: "US Government",
    subject: "Civics",
    grade: "Grade 12",
  },
  {
    id: "C013",
    name: "Music Theory",
    subject: "Music",
    grade: "Grade 8",
  },
  {
    id: "C014",
    name: "Environmental Science",
    subject: "Science",
    grade: "Grade 10",
  },
  {
    id: "C015",
    name: "Drama Workshop",
    subject: "Drama",
    grade: "Grade 9",
  },
  {
    id: "C016",
    name: "Statistics",
    subject: "Mathematics",
    grade: "Grade 12",
  },
];

function RouteComponent() {
  return (
    <>
      <div className="sticky-ctx sticky top-(--tt,0) z-10 flex w-full flex-col items-start gap-4 bg-surface-2 py-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex gap-2">
          <Combobox.Root items={[...new Set(classesData.map((it) => it.subject))]}>
            <Combobox.Input placeholder="Subject" showClear />

            <Combobox.Popup>
              <Combobox.Empty>No items found.</Combobox.Empty>

              <Combobox.List>
                {(it) => (
                  <Combobox.Item key={it} value={it}>
                    {it}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>

          <Combobox.Root items={[...new Set(classesData.map((it) => it.grade))]}>
            <Combobox.Input placeholder="Grade" showClear />

            <Combobox.Popup>
              <Combobox.Empty>No items found.</Combobox.Empty>

              <Combobox.List>
                {(it) => (
                  <Combobox.Item key={it} value={it}>
                    {it}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Root>
        </div>

        <div className="flex items-center gap-1">
          <InputGroup.Root>
            <InputGroup.Input />
            <InputGroup.Addon>
              <Search />
            </InputGroup.Addon>
          </InputGroup.Root>

          <Button type="button">Reset</Button>
        </div>
      </div>

      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head>Class ID</Table.Head>
            <Table.Head>Name</Table.Head>
            <Table.Head>Subject</Table.Head>
            <Table.Head>Grade</Table.Head>
            <Table.Head></Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {classesData.map((it) => (
            <Table.Row key={it.id}>
              <Table.Cell>{it.id}</Table.Cell>
              <Table.Cell className="max-w-[20ch]">{it.name}</Table.Cell>
              <Table.Cell>{it.subject}</Table.Cell>
              <Table.Cell>
                <Chip>{it.grade}</Chip>
              </Table.Cell>
              <Table.Cell>
                <Link to="/classes/$id" params={{ id: it.id }}>
                  <ArrowRight />
                </Link>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </>
  );
}
