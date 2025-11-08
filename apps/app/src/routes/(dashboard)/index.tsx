import { createFileRoute } from "@tanstack/react-router";
import ChapterCard from "~/components/chapter-card";
import WelcomeBanner from "~/components/ui/8bit/blocks/welcome-banner";
import DailyQuestsPanel from "~/components/ui/8bit/blocks/daily-quests-panel";
import type { DailyQuest } from "~/components/ui/8bit/blocks/daily-quests-panel";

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

const dailyQuests: DailyQuest[] = [
  {
    id: "daily-1",
    title: "Code Warrior Challenge",
    description: "Complete 3 Python exercises to sharpen your skills!",
    progress: 2,
    total: 3,
    reward: {
      coins: 100,
      xp: 250,
    },
    completed: false,
  },
  {
    id: "daily-2",
    title: "Practice Makes Perfect",
    description: "Solve 5 coding challenges in any difficulty.",
    progress: 3,
    total: 5,
    reward: {
      coins: 150,
      xp: 300,
    },
    completed: false,
  },
  {
    id: "daily-3",
    title: "Knowledge Seeker",
    description: "Read and complete 2 tutorial lessons.",
    progress: 2,
    total: 2,
    reward: {
      coins: 75,
      xp: 200,
    },
    completed: true,
  },
  {
    id: "daily-4",
    title: "Bug Hunter",
    description: "Find and fix 3 bugs in the debugging section.",
    progress: 0,
    total: 3,
    reward: {
      coins: 120,
      xp: 280,
    },
    completed: false,
  },
];

function RouteComponent() {
  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Banner */}
      <WelcomeBanner />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main content */}
        <div className="flex-1 flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Chapters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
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

        {/* Sidebar */}
        <aside className="lg:w-80 flex flex-col gap-8">
          <DailyQuestsPanel quests={dailyQuests} streak={7} />
        </aside>
      </div>
    </div>
  );
}
