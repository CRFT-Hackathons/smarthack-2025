import {
  Button,
  Chart,
  Chip,
  DataList,
  Frame,
  Group,
  Heading,
  Table,
  Text,
} from "@project/ui";
import { createFileRoute, useParams } from "@tanstack/react-router";

import Pen from "~icons/iconoir/edit-pencil";
import Mail from "~icons/iconoir/mail";
import Plus from "~icons/iconoir/plus";

const studentsData = [
  {
    id: "S001",
    name: "Alice Johnson",
    grade: "Grade 10",
    age: 15,
    subjects: ["Mathematics", "History", "English"],
    guardian: {
      name: "Jane Johnson",
      phone: "123-456-7890",
      email: "jane.johnson@example.com",
    },
  },
  {
    id: "S002",
    name: "Brian Lee",
    grade: "Grade 11",
    age: 16,
    subjects: ["Physics", "Chemistry", "Mathematics"],
    guardian: {
      name: "David Lee",
      phone: "123-456-7891",
      email: "david.lee@example.com",
    },
  },
  {
    id: "S003",
    name: "Catherine Smith",
    grade: "Grade 8",
    age: 13,
    subjects: ["History", "Art", "Mathematics"],
    guardian: {
      name: "Mary Smith",
      phone: "123-456-7892",
      email: "mary.smith@example.com",
    },
  },
  {
    id: "S004",
    name: "David Kim",
    grade: "Grade 10",
    age: 15,
    subjects: ["Mathematics", "Computer Science", "Art"],
    status: "Active",
    guardian: {
      name: "Grace Kim",
      phone: "123-456-7893",
      email: "grace.kim@example.com",
    },
  },
  {
    id: "S005",
    name: "Emily Brown",
    grade: "Grade 9",
    age: 14,
    subjects: ["Biology", "English", "Physical Education"],
    status: "Active",
    guardian: {
      name: "Michael Brown",
      phone: "123-456-7894",
      email: "michael.brown@example.com",
    },
  },
  {
    id: "S006",
    name: "Franklin Turner",
    grade: "Grade 12",
    age: 17,
    subjects: ["Economics", "Mathematics", "History"],
    status: "Graduated",
    guardian: {
      name: "Sarah Turner",
      phone: "123-456-7895",
      email: "sarah.turner@example.com",
    },
  },
  {
    id: "S007",
    name: "Grace Lin",
    grade: "Grade 11",
    age: 16,
    subjects: ["Chemistry", "Physics", "Mathematics"],
    status: "Active",
    guardian: {
      name: "Andrew Lin",
      phone: "123-456-7896",
      email: "andrew.lin@example.com",
    },
  },
  {
    id: "S008",
    name: "Henry Patel",
    grade: "Grade 8",
    age: 13,
    subjects: ["English", "History", "Art"],
    status: "Active",
    guardian: {
      name: "Sunita Patel",
      phone: "123-456-7897",
      email: "sunita.patel@example.com",
    },
  },
  {
    id: "S009",
    name: "Isabella Martinez",
    grade: "Grade 9",
    age: 14,
    subjects: ["Biology", "Mathematics", "Spanish"],
    status: "Active",
    guardian: {
      name: "Carlos Martinez",
      phone: "123-456-7898",
      email: "carlos.martinez@example.com",
    },
  },
  {
    id: "S010",
    name: "Jack Wilson",
    grade: "Grade 12",
    age: 17,
    subjects: ["Computer Science", "Mathematics", "Physics"],
    status: "Active",
    guardian: {
      name: "Laura Wilson",
      phone: "123-456-7899",
      email: "laura.wilson@example.com",
    },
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
  {
    testId: "T011",
    studentId: "S001",
    subject: "History",
    score: 85,
    grade: "B",
    date: "2024-05-20",
    status: "Passed",
  },
  {
    testId: "T012",
    studentId: "S002",
    subject: "Chemistry",
    score: 67,
    grade: "D",
    date: "2024-05-21",
    status: "Passed",
  },
  {
    testId: "T013",
    studentId: "S003",
    subject: "Art",
    score: 90,
    grade: "A",
    date: "2024-05-22",
    status: "Passed",
  },
  {
    testId: "T014",
    studentId: "S004",
    subject: "Computer Science",
    score: 79,
    grade: "C",
    date: "2024-05-23",
    status: "Passed",
  },
  {
    testId: "T015",
    studentId: "S005",
    subject: "English",
    score: 82,
    grade: "B",
    date: "2024-05-24",
    status: "Passed",
  },
  {
    testId: "T016",
    studentId: "S006",
    subject: "Mathematics",
    score: 58,
    grade: "E",
    date: "2024-05-25",
    status: "Flopped",
  },
  {
    testId: "T017",
    studentId: "S007",
    subject: "Physics",
    score: 88,
    grade: "B",
    date: "2024-05-26",
    status: "Passed",
  },
  {
    testId: "T018",
    studentId: "S008",
    subject: "Art",
    score: 73,
    grade: "C",
    date: "2024-05-27",
    status: "Passed",
  },
  {
    testId: "T019",
    studentId: "S009",
    subject: "Biology",
    score: 80,
    grade: "B",
    date: "2024-05-28",
    status: "Passed",
  },
  {
    testId: "T020",
    studentId: "S010",
    subject: "Mathematics",
    score: 94,
    grade: "A",
    date: "2024-05-29",
    status: "Passed",
  },
  {
    testId: "T021",
    studentId: "S001",
    subject: "English",
    score: 87,
    grade: "B",
    date: "2024-06-01",
    status: "Passed",
  },
  {
    testId: "T022",
    studentId: "S001",
    subject: "Mathematics",
    score: 95,
    grade: "A+",
    date: "2024-06-05",
    status: "Passed",
  },
  {
    testId: "T023",
    studentId: "S001",
    subject: "History",
    score: 80,
    grade: "B",
    date: "2024-06-10",
    status: "Passed",
  },
  {
    testId: "T024",
    studentId: "S002",
    subject: "Chemistry",
    score: 72,
    grade: "C",
    date: "2024-06-02",
    status: "Passed",
  },
  {
    testId: "T025",
    studentId: "S002",
    subject: "Physics",
    score: 60,
    grade: "D",
    date: "2024-06-06",
    status: "Passed",
  },
  {
    testId: "T026",
    studentId: "S002",
    subject: "Mathematics",
    score: 85,
    grade: "B",
    date: "2024-06-11",
    status: "Passed",
  },
  {
    testId: "T027",
    studentId: "S003",
    subject: "Art",
    score: 88,
    grade: "B",
    date: "2024-06-03",
    status: "Passed",
  },
  {
    testId: "T028",
    studentId: "S003",
    subject: "History",
    score: 74,
    grade: "C",
    date: "2024-06-07",
    status: "Passed",
  },
  {
    testId: "T029",
    studentId: "S003",
    subject: "Mathematics",
    score: 65,
    grade: "D",
    date: "2024-06-12",
    status: "Passed",
  },
  {
    testId: "T030",
    studentId: "S004",
    subject: "Mathematics",
    score: 90,
    grade: "A",
    date: "2024-06-04",
    status: "Passed",
  },
  {
    testId: "T031",
    studentId: "S004",
    subject: "Computer Science",
    score: 85,
    grade: "B",
    date: "2024-06-08",
    status: "Passed",
  },
  {
    testId: "T032",
    studentId: "S004",
    subject: "Art",
    score: 78,
    grade: "C",
    date: "2024-06-13",
    status: "Passed",
  },
  {
    testId: "T033",
    studentId: "S005",
    subject: "Biology",
    score: 89,
    grade: "B",
    date: "2024-06-05",
    status: "Passed",
  },
  {
    testId: "T034",
    studentId: "S005",
    subject: "English",
    score: 84,
    grade: "B",
    date: "2024-06-09",
    status: "Passed",
  },
  {
    testId: "T035",
    studentId: "S005",
    subject: "Physical Education",
    score: 93,
    grade: "A",
    date: "2024-06-14",
    status: "Passed",
  },
  {
    testId: "T036",
    studentId: "S006",
    subject: "Economics",
    score: 70,
    grade: "C",
    date: "2024-06-06",
    status: "Passed",
  },
  {
    testId: "T037",
    studentId: "S006",
    subject: "Mathematics",
    score: 62,
    grade: "D",
    date: "2024-06-10",
    status: "Passed",
  },
  {
    testId: "T038",
    studentId: "S006",
    subject: "History",
    score: 75,
    grade: "C",
    date: "2024-06-15",
    status: "Passed",
  },
  {
    testId: "T039",
    studentId: "S007",
    subject: "Chemistry",
    score: 86,
    grade: "B",
    date: "2024-06-07",
    status: "Passed",
  },
  {
    testId: "T040",
    studentId: "S007",
    subject: "Physics",
    score: 91,
    grade: "A",
    date: "2024-06-11",
    status: "Passed",
  },
  {
    testId: "T041",
    studentId: "S007",
    subject: "Mathematics",
    score: 88,
    grade: "B",
    date: "2024-06-16",
    status: "Passed",
  },
  {
    testId: "T042",
    studentId: "S008",
    subject: "English",
    score: 79,
    grade: "C",
    date: "2024-06-08",
    status: "Passed",
  },
  {
    testId: "T043",
    studentId: "S008",
    subject: "History",
    score: 82,
    grade: "B",
    date: "2024-06-12",
    status: "Passed",
  },
  {
    testId: "T044",
    studentId: "S008",
    subject: "Art",
    score: 85,
    grade: "B",
    date: "2024-06-17",
    status: "Passed",
  },
  {
    testId: "T045",
    studentId: "S009",
    subject: "Biology",
    score: 77,
    grade: "C",
    date: "2024-06-09",
    status: "Passed",
  },
  {
    testId: "T046",
    studentId: "S009",
    subject: "Mathematics",
    score: 90,
    grade: "A",
    date: "2024-06-13",
    status: "Passed",
  },
  {
    testId: "T047",
    studentId: "S009",
    subject: "Spanish",
    score: 83,
    grade: "B",
    date: "2024-06-18",
    status: "Passed",
  },
  {
    testId: "T048",
    studentId: "S010",
    subject: "Computer Science",
    score: 96,
    grade: "A+",
    date: "2024-06-10",
    status: "Passed",
  },
  {
    testId: "T049",
    studentId: "S010",
    subject: "Mathematics",
    score: 92,
    grade: "A",
    date: "2024-06-14",
    status: "Passed",
  },
  {
    testId: "T050",
    studentId: "S010",
    subject: "Physics",
    score: 89,
    grade: "B",
    date: "2024-06-19",
    status: "Passed",
  },
];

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
];

const notesData = [
  {
    id: "N001",
    studentId: "S001",
    author: "Mr. Smith",
    date: "2024-05-15",
    text: "Alice is showing great improvement in Mathematics.",
  },
  {
    id: "N002",
    studentId: "S001",
    author: "Ms. Davis",
    date: "2024-05-20",
    text: "Needs to participate more in class discussions.",
  },
  {
    id: "N003",
    studentId: "S002",
    author: "Mr. Jones",
    date: "2024-05-18",
    text: "Brian has a strong aptitude for Physics.",
  },
];

export const Route = createFileRoute("/(dashboard)/students/$id")({
  component: RouteComponent,
});

const chartConfig = {
  score: {
    label: "Score",
    color: "var(--accent-a9)",
  },
} satisfies Chart.Config;

const subjectPerformanceChartConfig = {
  score: {
    label: "Average Score",
    color: "var(--accent-a9)",
  },
} satisfies Chart.Config;

function RouteComponent() {
  const { id } = useParams({ from: "/(dashboard)/students/$id" });
  const student = studentsData.find((s) => s.id === id);
  const studentTests = testResultsData.filter((t) => t.studentId === id);
  const studentClasses = classesData.filter((c) =>
    student?.subjects?.includes(c.subject),
  );
  const studentNotes = notesData.filter((n) => n.studentId === id);

  const chartData = studentTests.map((test) => ({
    date: test.date,
    score: test.score,
  }));

  const subjectPerformanceData =
    student?.subjects?.map((subject) => {
      const subjectTests = studentTests.filter((t) => t.subject === subject);
      const averageScore =
        subjectTests.reduce((acc, t) => acc + t.score, 0) / subjectTests.length;
      return {
        subject,
        score: averageScore,
      };
    }) || [];

  if (!student) {
    return <div>Student not found</div>;
  }

  return (
    <div className="space-y-4">
      <Frame.Header className="flex w-full flex-row items-center justify-between gap-6">
        <div>
          <Frame.Title>
            <Heading size="3xl" weight="plus" className="flex items-center gap-2">
              {student.name}
              {student.status && (
                <Chip
                  variant={student.status === "Active" ? "success" : "default"}
                  className="ml-2"
                >
                  {student.status}
                </Chip>
              )}
            </Heading>
          </Frame.Title>
          <Frame.Description>
            <span className="font-medium">{student.grade}</span> &mdash; {student.age}{" "}
            years old
            <br />
            <span className="text-sm text-muted">
              Guardian: {student.guardian.name} ({student.guardian.phone})
            </span>
          </Frame.Description>
        </div>

        <Group.Root className="flex gap-2">
          <Button aria-label={`Edit ${student.name}`}>
            <Pen /> Edit Student
          </Button>
          <Button aria-label="Add Test Result">
            <Plus /> Add Test Result
          </Button>
          <Button
            render={
              <a
                href={`mailto:${student.guardian.email}`}
                aria-label={`Contact guardian of ${student.name}`}
                tabIndex={0}
              />
            }
          >
            <Mail /> Contact Guardian
          </Button>
        </Group.Root>
      </Frame.Header>

      <main className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <Frame.Root>
            <Frame.Header>
              <Frame.Title>
                <Heading size="xl" weight="plus">
                  Test Results
                </Heading>
              </Frame.Title>
            </Frame.Header>
            <Frame.Panel>
              <Table.Root>
                <Table.Header>
                  <Table.Row>
                    <Table.Head>Test ID</Table.Head>
                    <Table.Head>Subject</Table.Head>
                    <Table.Head>Score</Table.Head>
                    <Table.Head>Grade</Table.Head>
                    <Table.Head>Date</Table.Head>
                    <Table.Head>Status</Table.Head>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {studentTests.map((result) => (
                    <Table.Row key={result.testId}>
                      <Table.Cell>{result.testId}</Table.Cell>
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

          <Frame.Root>
            <Frame.Header>
              <Frame.Title>
                <Heading size="xl" weight="plus">
                  Performance
                </Heading>
              </Frame.Title>
            </Frame.Header>
            <Frame.Panel>
              <Chart.Container config={chartConfig} className="h-64 w-full">
                <Chart.AreaChart data={chartData}>
                  <Chart.CartesianGrid vertical={false} />
                  <Chart.XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <Chart.YAxis tickLine={false} axisLine={false} tickMargin={8} />
                  <Chart.Tooltip cursor content={<Chart.TooltipContent hideLabel />} />
                  <Chart.Area
                    dataKey="score"
                    type="linear"
                    fill="var(--color-score)"
                    fillOpacity={0.4}
                    stroke="var(--color-score)"
                  />
                </Chart.AreaChart>
              </Chart.Container>
            </Frame.Panel>
          </Frame.Root>
        </div>

        <aside className="col-span-1 space-y-4">
          <Frame.Root>
            <Frame.Header>
              <Frame.Title>
                <Heading size="xl" weight="plus">
                  Enrolled Classes
                </Heading>
              </Frame.Title>
            </Frame.Header>
            <Frame.Panel>
              <DataList.Root>
                {studentClasses.map((it) => (
                  <DataList.Item key={it.id}>
                    <DataList.Label>{it.name}</DataList.Label>
                    <DataList.Value>
                      <Chip>{it.grade}</Chip>
                    </DataList.Value>
                  </DataList.Item>
                ))}
              </DataList.Root>
            </Frame.Panel>
          </Frame.Root>

          <Frame.Root>
            <Frame.Header>
              <Frame.Title>
                <Heading size="xl" weight="plus">
                  Subject Performance
                </Heading>
              </Frame.Title>
            </Frame.Header>
            <Frame.Panel>
              <Chart.Container
                config={subjectPerformanceChartConfig}
                className="h-64 w-full"
              >
                <Chart.RadarChart data={subjectPerformanceData}>
                  <Chart.PolarGrid />
                  <Chart.PolarAngleAxis dataKey="subject" />
                  <Chart.PolarRadiusAxis />
                  <Chart.Tooltip content={<Chart.TooltipContent hideLabel />} />
                  <Chart.Radar
                    dataKey="score"
                    fill="var(--color-score)"
                    fillOpacity={0.6}
                  />
                </Chart.RadarChart>
              </Chart.Container>
            </Frame.Panel>
          </Frame.Root>

          <Frame.Root>
            <Frame.Header>
              <Frame.Title>
                <Heading size="xl" weight="plus">
                  Teacher's Notes
                </Heading>
              </Frame.Title>
            </Frame.Header>
            <Frame.Panel>
              <DataList.Root>
                {studentNotes.map((note) => (
                  <DataList.Item key={note.id}>
                    <DataList.Label>
                      <Text weight="plus">{note.author}</Text> on {note.date}
                    </DataList.Label>
                    <DataList.Value>{note.text}</DataList.Value>
                  </DataList.Item>
                ))}
              </DataList.Root>
            </Frame.Panel>
          </Frame.Root>
        </aside>
      </main>
    </div>
  );
}
