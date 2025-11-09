import { Button, Combobox, InputGroup, Table } from "@project/ui";
import { createFileRoute, Link } from "@tanstack/react-router";

import ArrowRight from "~icons/iconoir/nav-arrow-right";
import Search from "~icons/iconoir/search";

export const Route = createFileRoute("/(dashboard)/students/")({
  component: RouteComponent,
});

const studentsData = [
  {
    id: "S001",
    name: "Alice Johnson",
    grade: "Grade 10",
    age: 15,
  },
  {
    id: "S002",
    name: "Brian Lee",
    grade: "Grade 11",
    age: 16,
  },
  {
    id: "S003",
    name: "Catherine Smith",
    grade: "Grade 8",
    age: 13,
  },
  {
    id: "S004",
    name: "David Kim",
    grade: "Grade 10",
    age: 15,
    subjects: ["Mathematics", "Computer Science", "Art"],
    status: "Active",
  },
  {
    id: "S005",
    name: "Emily Brown",
    grade: "Grade 9",
    age: 14,
    subjects: ["Biology", "English", "Physical Education"],
    status: "Active",
  },
  {
    id: "S006",
    name: "Franklin Turner",
    grade: "Grade 12",
    age: 17,
    subjects: ["Economics", "Mathematics", "History"],
    status: "Graduated",
  },
  {
    id: "S007",
    name: "Grace Lin",
    grade: "Grade 11",
    age: 16,
    subjects: ["Chemistry", "Physics", "Mathematics"],
    status: "Active",
  },
  {
    id: "S008",
    name: "Henry Patel",
    grade: "Grade 8",
    age: 13,
    subjects: ["English", "History", "Art"],
    status: "Active",
  },
  {
    id: "S009",
    name: "Isabella Martinez",
    grade: "Grade 9",
    age: 14,
    subjects: ["Biology", "Mathematics", "Spanish"],
    status: "Active",
  },
  {
    id: "S010",
    name: "Jack Wilson",
    grade: "Grade 12",
    age: 17,
    subjects: ["Computer Science", "Mathematics", "Physics"],
    status: "Active",
  },
];

function RouteComponent() {
  return (
    <>
      <div className="sticky-ctx sticky top-(--tt,0) z-10 flex w-full flex-col items-start gap-4 bg-surface-2 py-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex gap-2">
          <Combobox.Root items={[...new Set(studentsData.map((it) => it.grade))]}>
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
            <Table.Head>ID</Table.Head>
            <Table.Head>Name</Table.Head>
            <Table.Head>Grade</Table.Head>
            <Table.Head>Age</Table.Head>
            <Table.Head></Table.Head>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {studentsData.map((it) => (
            <Table.Row key={it.id}>
              <Table.Cell>{it.id}</Table.Cell>
              <Table.Cell>{it.name}</Table.Cell>
              <Table.Cell>{it.grade}</Table.Cell>
              <Table.Cell>{it.age}</Table.Cell>
              <Table.Cell>
                <Link to="/students/$id" params={{ id: it.id }}>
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
