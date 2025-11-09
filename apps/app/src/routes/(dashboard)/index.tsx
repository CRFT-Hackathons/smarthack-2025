import { createFileRoute, Link } from "@tanstack/react-router";
import WelcomeBanner from "~/components/ui/8bit/blocks/welcome-banner";
import DailyQuestsPanel from "~/components/ui/8bit/blocks/daily-quests-panel";
import PixelarticonsAndroid from "~icons/pixelarticons/android";
import PixelarticonsTrophy from "~icons/pixelarticons/trophy";
import PixelarticonsBullseyeArrow from "~icons/pixelarticons/bullseye-arrow";
import PixelarticonsCalculator from "~icons/pixelarticons/calculator";
import PixelarticonsFillHalf from "~icons/pixelarticons/fill-half";
import PixelarticonsBookOpen from "~icons/pixelarticons/book-open";
import type { DailyQuest } from "~/components/ui/8bit/blocks/daily-quests-panel";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/8bit/card";
import { Progress } from "~/components/ui/8bit/progress";
import PixelarticonsInvert from "~icons/pixelarticons/invert";

export const Route = createFileRoute("/(dashboard)/")({
  component: RouteComponent,
});

// Define subjects/courses
const courses = [
  {
    id: "matematica",
    title: "Mathematics",
    emoji: <PixelarticonsCalculator className="size-10 text-blue-400" />,
    description: "Natural numbers, fractions, geometry and more",
    color: "from-blue-500 to-cyan-500",
    chapters: 6,
    lessons: 50,
    progress: 15,
  },
  {
    id: "fizica",
    title: "Physics",
    emoji: <PixelarticonsFillHalf className="size-10 text-purple-400" />,
    description:
      "Basic concepts, mechanical, thermal, electrical and optical phenomena",
    color: "from-purple-500 to-pink-500",
    chapters: 5,
    lessons: 48,
    progress: 34, // 70% completion (34/48 = ~70%)
  },
  {
    id: "geometrie",
    title: "Geometry",
    emoji: <PixelarticonsInvert className="size-10 text-green-400" />,
    description: "Points, lines, angles, geometric figures and theorems",
    color: "from-green-500 to-emerald-500",
    chapters: 4,
    lessons: 35,
    progress: 0,
  },
];

const dailyQuests: DailyQuest[] = [
  {
    id: "daily-1",
    title: "Math Master",
    description: "Complete 3 mathematics lessons!",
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
    description: "Answer 10 questions correctly in Practice Mode.",
    progress: 6,
    total: 10,
    reward: {
      coins: 150,
      xp: 300,
    },
    completed: false,
  },
  {
    id: "daily-3",
    title: "Quick Battle Winner",
    description: "Win 2 Quick Battles.",
    progress: 2,
    total: 2,
    reward: {
      coins: 200,
      xp: 400,
    },
    completed: true,
  },
  {
    id: "daily-4",
    title: "Knowledge Seeker",
    description: "Explore 3 different courses.",
    progress: 1,
    total: 3,
    reward: {
      coins: 75,
      xp: 150,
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
        <div className="flex-1 flex flex-col gap-6">
          <div>
            <div className="text-3xl font-bold mb-2 flex gap-4 justify-start items-baseline">
              <PixelarticonsBookOpen className="size-7 text-orange-400" />{" "}
              <span>Available Courses</span>
            </div>
            <p className="text-muted-foreground">
              Choose a course to start learning
            </p>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Link
                key={course.id}
                to="/lesson"
                search={{ subject: course.id, chapter: null }}
              >
                <Card className="h-full cursor-pointer hover:shadow-lg transition-all duration-200">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-4xl">{course.emoji}</div>
                      <div className="text-xs font-semibold px-3 py-1 bg-primary/10 text-primary rounded-full">
                        {course.lessons} lessons
                      </div>
                    </div>
                    <CardTitle className="text-xl">{course.title}</CardTitle>
                    <CardDescription>{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">
                          {course.progress}/{course.lessons}
                        </span>
                      </div>
                      <Progress
                        value={(course.progress / course.lessons) * 100}
                        className="h-2"
                      />
                      <div className="flex gap-2 text-xs text-muted-foreground">
                        <span>📖 {course.chapters} chapters</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-4">
            <h3 className="text-2xl font-bold mb-4">⚡ Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link to="/practice">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">
                        <PixelarticonsBullseyeArrow className="size-10 text-red-400" />
                      </div>
                      <div>
                        <h4 className="font-bold">Practice Mode</h4>
                        <p className="text-xs text-muted-foreground">
                          Practice with questions
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/quick-battle">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">
                        <PixelarticonsAndroid className="size-10 text-green-400" />
                      </div>
                      <div>
                        <h4 className="font-bold">Quick Battle</h4>
                        <p className="text-xs text-muted-foreground">
                          Fight 1v1 with bot
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/battle-royale">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">
                        <PixelarticonsTrophy className="size-10 text-yellow-400" />
                      </div>
                      <div>
                        <h4 className="font-bold">Battle Royale</h4>
                        <p className="text-xs text-muted-foreground">
                          10 players, 1 winner
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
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
