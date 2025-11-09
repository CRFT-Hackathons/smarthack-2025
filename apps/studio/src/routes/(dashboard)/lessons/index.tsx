import { Button, Card, Combobox, Frame, Heading, Input, Select, Text } from "@project/ui";
import { createFileRoute, Link } from "@tanstack/react-router";
import React from "react";

import Plus from "~icons/iconoir/plus";

export const Route = createFileRoute("/(dashboard)/lessons/")({
  component: RouteComponent,
});

const lessonsData = [
  {
    id: "L001",
    title: "Introduction to Algebra",
    subject: "Mathematics",
    grade: "Grade 10",
    description: "Basic concepts of algebraic expressions and equations.",
  },
  {
    id: "L002",
    title: "The Renaissance",
    subject: "History",
    grade: "Grade 8",
    description: "A deep dive into the art and culture of the Renaissance period.",
  },
  {
    id: "L003",
    title: "Newton's Laws of Motion",
    subject: "Physics",
    grade: "Grade 11",
    description: "Understanding the fundamental principles of motion and force.",
  },
  {
    id: "L004",
    title: "Cellular Biology",
    subject: "Biology",
    grade: "Grade 9",
    description: "Exploring the structure and function of cells.",
  },
  {
    id: "L005",
    title: "Chemical Reactions",
    subject: "Chemistry",
    grade: "Grade 11",
    description: "An introduction to the types and mechanisms of chemical reactions.",
  },
  {
    id: "L006",
    title: "Introduction to Spanish",
    subject: "Spanish",
    grade: "Grade 9",
    description: "Basics of Spanish grammar and vocabulary.",
  },
  {
    id: "L007",
    title: "Data Structures in Python",
    subject: "Computer Science",
    grade: "Grade 12",
    description: "Learning about lists, dictionaries, and other data structures.",
  },
  {
    id: "L008",
    title: "Impressionism in Art",
    subject: "Art",
    grade: "Grade 8",
    description: "A study of the Impressionist movement and its key artists.",
  },
];

function RouteComponent() {
  return (
    <div className="space-y-4">
      <Frame.Header>
        <Frame.Title>
          <Heading size="3xl" weight="plus">
            Lesson Library
          </Heading>
        </Frame.Title>
        <Frame.Description>Browse, search, and manage lesson plans.</Frame.Description>
      </Frame.Header>

      <Frame.Root>
        <Frame.Header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Input placeholder="Search lessons..." />

            <Combobox.Root items={[...new Set(lessonsData.map((it) => it.subject))]}>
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

            <Combobox.Root items={[...new Set(lessonsData.map((it) => it.grade))]}>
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
          <Button>
            <Plus /> Create New Lesson
          </Button>
        </Frame.Header>
        <Frame.Panel className="overflow-clip not-has-[table]:p-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {lessonsData.map((lesson) => (
              <Card.Root key={lesson.id} className="rounded-none">
                <Card.Header>
                  <Card.Title>{lesson.title}</Card.Title>
                  <Card.Description>
                    {lesson.subject} - {lesson.grade}
                  </Card.Description>
                </Card.Header>
                <Card.Panel>
                  <Text>{lesson.description}</Text>
                </Card.Panel>
                <Card.Footer>
                  <Button
                    variant="default"
                    render={<Link to="/lessons/$id" params={{ id: lesson.id }} />}
                  >
                    View Lesson
                  </Button>
                </Card.Footer>
              </Card.Root>
            ))}
          </div>
        </Frame.Panel>
      </Frame.Root>
    </div>
  );
}
