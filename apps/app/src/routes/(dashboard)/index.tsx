import { authKit } from "@project/auth-kit";
import { Button } from "@project/ui";
import { createFileRoute } from "@tanstack/react-router";
import ChapterCard from "~/components/chapter-card";
import Header from "~/components/header";

export const Route = createFileRoute("/(dashboard)/")({
  component: RouteComponent,
});

const chapters = [
  {
    id: 1,
    title: "Introduction to Python",
    completed: 13,
    total: 13,
    status: "completed" as const,
  },
  {
    id: 2,
    title: "Python Fundamentals",
    completed: 3,
    total: 13,
    status: "in-progress" as const,
  },
  {
    id: 3,
    title: "Data Structures",
    completed: 0,
    total: 15,
    status: "locked" as const,
  },
  {
    id: 4,
    title: "Object-Oriented Programming",
    completed: 0,
    total: 12,
    status: "locked" as const,
  },
  {
    id: 5,
    title: "Working with APIs",
    completed: 0,
    total: 10,
    status: "locked" as const,
  },
  {
    id: 6,
    title: "Databases & SQL",
    completed: 0,
    total: 14,
    status: "locked" as const,
  },
  {
    id: 7,
    title: "Introduction to Go",
    completed: 0,
    total: 11,
    status: "locked" as const,
  },
  {
    id: 8,
    title: "Go Concurrency",
    completed: 0,
    total: 13,
    status: "locked" as const,
  },
];

function RouteComponent() {
  return (
    <div>
      Hello "/(dashboard)/"!
      <Button onClick={() => authKit.sdk.passkey.addPasskey()}>
        add passkey
      </Button>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {chapters.map((chapter) => (
          <ChapterCard
            key={chapter.id}
            chapterNumber={chapter.id}
            title={chapter.title}
            completed={chapter.completed}
            total={chapter.total}
            status={chapter.status}
          />
        ))}
      </div>
    </div>
  );
}
