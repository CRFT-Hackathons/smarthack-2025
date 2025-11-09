import {
  Button,
  Chart,
  Chip,
  Combobox,
  Frame,
  Heading,
  Input,
  Menu,
  Table,
  Text,
} from "@project/ui";
import { createFileRoute, Link } from "@tanstack/react-router";
import React from "react";

import Edit from "~icons/iconoir/edit-pencil";
import View from "~icons/iconoir/eye";
import More from "~icons/iconoir/more-vert";
import Plus from "~icons/iconoir/plus";

export const Route = createFileRoute("/(dashboard)/tests/")({
  component: RouteComponent,
});

const testResultsData = [
  // Existing data...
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
    status: "Failed",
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
    status: "Failed",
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
    status: "Failed",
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

const gradeDistributionConfig = {
  count: {
    label: "Number of Students",

    color: "var(--accent-9)",
  },
} satisfies Chart.Config;

const averageScoreConfig = {
  score: {
    label: "Score",

    color: "var(--accent-9)",
  },
} satisfies Chart.Config;

function RouteComponent() {
  const [searchTerm, setSearchTerm] = React.useState("");

  const averageScore =
    testResultsData.reduce((acc, t) => acc + t.score, 0) /
      (testResultsData.length || 1) || 0;

  const passCount = testResultsData.filter((t) => t.status === "Passed").length;

  const passRate = (passCount / (testResultsData.length || 1)) * 100;

  const gradeDistribution = testResultsData.reduce(
    (acc, test) => {
      acc[test.grade] = (acc[test.grade] || 0) + 1;

      return acc;
    },

    {} as Record<string, number>,
  );

  const gradeDistributionData = Object.entries(gradeDistribution).map(
    ([grade, count]) => ({ grade, count }),
  );

  const averageScoreData = [{ name: "score", value: averageScore }];

  return (
    <div className="space-y-4">
      <Frame.Header className="flex w-full flex-row items-center justify-between">
        <div>
          <Frame.Title>
            <Heading size="3xl" weight="plus">
              Test Results
            </Heading>
          </Frame.Title>

          <Frame.Description>
            View and filter all test results across the school.
          </Frame.Description>
        </div>

        <Button>
          <Plus /> Add Test Result
        </Button>
      </Frame.Header>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 space-y-4">
          <Frame.Root>
            <Frame.Header className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Search by student name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

                <Combobox.Root
                  items={[...new Set(testResultsData.map((it) => it.subject))]}
                >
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

                <Combobox.Root
                  items={[...new Set(testResultsData.map((it) => it.grade))]}
                >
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
            </Frame.Header>

            <Frame.Panel>
              <Table.Root>
                <Table.Header>
                  <Table.Row>
                    <Table.Head>Student</Table.Head>

                    <Table.Head>Subject</Table.Head>

                    <Table.Head>Score</Table.Head>

                    <Table.Head>Grade</Table.Head>

                    <Table.Head>Status</Table.Head>

                    <Table.Head />
                  </Table.Row>
                </Table.Header>

                <Table.Body>
                  {testResultsData.map((result) => (
                    <Table.Row key={result.testId}>
                      <Table.Cell>{result.studentId}</Table.Cell>

                      <Table.Cell>{result.subject}</Table.Cell>

                      <Table.Cell>{result.score}</Table.Cell>

                      <Table.Cell>{result.grade}</Table.Cell>

                      <Table.Cell>
                        <Chip variant={result.status === "Passed" ? "success" : "danger"}>
                          {result.status}
                        </Chip>
                      </Table.Cell>

                      <Table.Cell className="text-right">
                        <Menu.Root>
                          <Menu.Trigger render={<Button size="icon-sm" />}>
                            <More />
                          </Menu.Trigger>

                          <Menu.Popup>
                            <Menu.Item
                              render={
                                <Link
                                  to="/students/$id"
                                  params={{ id: result.studentId }}
                                />
                              }
                            >
                              <View /> View Student
                            </Menu.Item>

                            <Menu.Item>
                              <Edit /> Edit Test
                            </Menu.Item>
                          </Menu.Popup>
                        </Menu.Root>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            </Frame.Panel>
          </Frame.Root>
        </div>

        <div className="col-span-1 space-y-4">
          <Frame.Root>
            <Frame.Header>
              <Frame.Title>
                <Heading size="xl" weight="plus">
                  Analytics
                </Heading>
              </Frame.Title>
            </Frame.Header>

            <Frame.Panel className="flex items-center justify-around gap-4 p-6">
              <Chart.Container config={averageScoreConfig} className="relative h-40 w-40">
                <Chart.RadialBarChart
                  data={averageScoreData}
                  startAngle={-90}
                  endAngle={270}
                  innerRadius="70%"
                  outerRadius="100%"
                >
                  <Chart.PolarAngleAxis type="number" domain={[0, 100]} tick={false} />

                  <Chart.RadialBar
                    dataKey="value"
                    background
                    cornerRadius={10}
                    fill="var(--color-score)"
                  />
                </Chart.RadialBarChart>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Text size="sm" weight="plus" className="text-muted-foreground">
                    Average
                  </Text>

                  <Text size="3xl" weight="plus">
                    {averageScore.toFixed(1)}
                  </Text>
                </div>
              </Chart.Container>

              <div className="text-center">
                <Text size="sm" weight="plus" className="text-muted-foreground">
                  Pass Rate
                </Text>

                <Text size="3xl" weight="plus">
                  {passRate.toFixed(1)}%
                </Text>
              </div>
            </Frame.Panel>
          </Frame.Root>

          <Frame.Root>
            <Frame.Header>
              <Frame.Title>
                <Heading size="xl" weight="plus">
                  Grade Distribution
                </Heading>
              </Frame.Title>
            </Frame.Header>

            <Frame.Panel>
              <Chart.Container config={gradeDistributionConfig}>
                <Chart.BarChart data={gradeDistributionData}>
                  <Chart.CartesianGrid vertical={false} />

                  <Chart.XAxis dataKey="grade" tickLine={false} axisLine={false} />

                  <Chart.YAxis tickLine={false} axisLine={false} />

                  <Chart.Tooltip
                    cursor={false}
                    content={<Chart.TooltipContent hideLabel />}
                  />

                  <Chart.Bar dataKey="count" fill="var(--color-count)" />
                </Chart.BarChart>
              </Chart.Container>
            </Frame.Panel>
          </Frame.Root>
        </div>
      </div>
    </div>
  );
}
