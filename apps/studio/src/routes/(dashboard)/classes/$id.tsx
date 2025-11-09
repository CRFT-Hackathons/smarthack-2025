import { Chart, Chip, Frame, Heading, Table, Text } from "@project/ui";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(dashboard)/classes/$id")({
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

const testResultsData = [
  {
    testId: "T001",
    studentId: "S001",
    subject: "Mathematics",
    score: 92,
    grade: "A",
    date: "2024-05-10",
    status: "Passed",
  },
  {
    testId: "T002",
    studentId: "S002",
    subject: "Physics",
    score: 45,
    grade: "F",
    date: "2024-05-12",
    status: "Flopped",
  },
  {
    testId: "T003",
    studentId: "S003",
    subject: "History",
    score: 78,
    grade: "C",
    date: "2024-05-15",
    status: "Passed",
  },
  {
    testId: "T004",
    studentId: "S004",
    subject: "Mathematics",
    score: 88,
    grade: "B",
    date: "2024-05-10",
    status: "Passed",
  },
  {
    testId: "T005",
    studentId: "S005",
    subject: "Biology",
    score: 91,
    grade: "A",
    date: "2024-05-13",
    status: "Passed",
  },
  {
    testId: "T006",
    studentId: "S006",
    subject: "Economics",
    score: 32,
    grade: "F",
    date: "2024-05-14",
    status: "Flopped",
  },
  {
    testId: "T007",
    studentId: "S007",
    subject: "Chemistry",
    score: 82,
    grade: "B",
    date: "2024-.05-11",
    status: "Passed",
  },
  {
    testId: "T008",
    studentId: "S008",
    subject: "English",
    score: 76,
    grade: "C",
    date: "2024-05-16",
    status: "Passed",
  },
  {
    testId: "T009",
    studentId: "S009",
    subject: "Spanish",
    score: 55,
    grade: "E",
    date: "2024-05-17",
    status: "Flopped",
  },
  {
    testId: "T010",
    studentId: "S010",
    subject: "Computer Science",
    score: 97,
    grade: "A+",
    date: "2024-05-18",
    status: "Passed",
  },
];

const chartConfig = {
  passed: {
    label: "Passed",
    color: "var(--success-9)",
  },
  failed: {
    label: "Failed",
    color: "var(--danger-9)",
  },
} satisfies Chart.Config;

function RouteComponent() {
  const passedCount = testResultsData.filter(
    (result) => result.status === "Passed",
  ).length;
  const failedCount = testResultsData.length - passedCount;
  const chartData = [
    {
      status: "Tests",
      passed: passedCount,
      failed: failedCount,
    },
  ];

  return (
    <main className="grid gap-y-4 pt-2">
      <div className="p-8">
        <Heading size="2xl" weight="plus">
          Class
        </Heading>

        <Text>An overview of the school's activities and performance.</Text>
      </div>

      <Frame.Root>
        <Frame.Header>
          <Frame.Title>
            <Heading size="xl" weight="plus">
              Students
            </Heading>
          </Frame.Title>

          <Frame.Description>
            Manage student information and track their progress.
          </Frame.Description>
        </Frame.Header>
        <Frame.Panel>
          <Table.Root>
            <Table.Header>
              <Table.Row>
                <Table.Head>ID</Table.Head>
                <Table.Head>Name</Table.Head>
                <Table.Head>Grade</Table.Head>
                <Table.Head>Age</Table.Head>
              </Table.Row>
            </Table.Header>

            <Table.Body>
              {studentsData.map((it) => (
                <Table.Row key={it.id}>
                  <Table.Cell>{it.id}</Table.Cell>
                  <Table.Cell>{it.name}</Table.Cell>
                  <Table.Cell>{it.grade}</Table.Cell>
                  <Table.Cell>{it.age}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Frame.Panel>
      </Frame.Root>

      <Frame.Root>
        <Frame.Header>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Frame.Title>
                <Heading size="xl" weight="plus">
                  Test Results
                </Heading>
              </Frame.Title>
              <Frame.Description>
                View recent test scores and student performance.
              </Frame.Description>
            </div>
            <Chart.Container config={chartConfig} className="h-10 w-80">
              <Chart.BarChart data={chartData} layout="vertical">
                <Chart.CartesianGrid horizontal={false} />
                <Chart.XAxis type="number" hide />

                <Chart.YAxis
                  dataKey="status"
                  type="category"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <Chart.Tooltip
                  cursor={false}
                  content={<Chart.TooltipContent hideLabel />}
                />
                <Chart.Bar
                  dataKey="passed"
                  stackId="a"
                  fill="var(--color-passed)"
                  radius={[6, 0, 0, 6]}
                >
                  <Chart.LabelList
                    position="insideLeft"
                    className="fill-success-contrast"
                  />
                </Chart.Bar>
                <Chart.Bar
                  dataKey="failed"
                  stackId="a"
                  fill="var(--color-failed)"
                  radius={[0, 6, 6, 0]}
                />
              </Chart.BarChart>
            </Chart.Container>
          </div>
        </Frame.Header>
        <Frame.Panel>
          <Table.Root>
            <Table.Header>
              <Table.Row>
                <Table.Head>Test ID</Table.Head>
                <Table.Head>Student ID</Table.Head>
                <Table.Head>Subject</Table.Head>
                <Table.Head>Score</Table.Head>
                <Table.Head>Grade</Table.Head>
                <Table.Head>Date</Table.Head>
                <Table.Head>Status</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {testResultsData.map((result) => (
                <Table.Row key={result.testId}>
                  <Table.Cell>{result.testId}</Table.Cell>
                  <Table.Cell>{result.studentId}</Table.Cell>
                  <Table.Cell>{result.subject}</Table.Cell>
                  <Table.Cell>{result.score}</Table.Cell>
                  <Table.Cell>{result.grade}</Table.Cell>
                  <Table.Cell>{result.date}</Table.Cell>
                  <Table.Cell>
                    <Chip variant={result.status === "Passed" ? "success" : "danger"}>
                      {result.status}
                    </Chip>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Frame.Panel>
      </Frame.Root>
    </main>
  );
}
