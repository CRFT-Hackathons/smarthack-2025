import { createFileRoute, Link } from "@tanstack/react-router";
import WelcomeBanner from "~/components/ui/8bit/blocks/welcome-banner";
import DailyQuestsPanel from "~/components/ui/8bit/blocks/daily-quests-panel";
import type { DailyQuest } from "~/components/ui/8bit/blocks/daily-quests-panel";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/8bit/card";

export const Route = createFileRoute("/(dashboard)/")({
  component: RouteComponent,
});

// Define subjects/courses
const courses = [
  {
    id: "matematica",
    title: "📐 Matematică",
    emoji: "📐",
    description: "Operații cu numere naturale, fracții, geometrie și mai mult",
    color: "from-blue-500 to-cyan-500",
    chapters: 6,
    lessons: 50,
    progress: 15,
  },
  {
    id: "fizica",
    title: "⚛️ Fizică",
    emoji: "⚛️",
    description: "Concepte de bază, fenomene mecanice, termice, electrice și optice",
    color: "from-purple-500 to-pink-500",
    chapters: 5,
    lessons: 48,
    progress: 8,
  },
  {
    id: "geometrie",
    title: "📏 Geometrie",
    emoji: "📏",
    description: "Puncte, drepte, unghiuri, figuri geometrice și teoreme",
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
    description: "Completează 3 lecții de matematică!",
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
    description: "Răspunde corect la 10 întrebări în Practice Mode.",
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
    description: "Câștigă 2 Quick Battles.",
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
    description: "Explorează 3 cursuri diferite.",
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
            <h2 className="text-3xl font-bold mb-2">📚 Cursuri Disponibile</h2>
            <p className="text-muted-foreground">Alege un curs pentru a începe să înveți</p>
          </div>
          
          {/* Courses Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Link key={course.id} to="/lesson" search={{ subject: course.id }}>
                <Card className="h-full cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02] border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-4xl">{course.emoji}</div>
                      <div className="text-xs font-semibold px-3 py-1 bg-primary/10 text-primary rounded-full">
                        {course.lessons} lecții
                      </div>
                    </div>
                    <CardTitle className="text-xl">{course.title}</CardTitle>
                    <CardDescription>{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progres</span>
                        <span className="font-semibold">{course.progress}/{course.lessons}</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2.5">
                        <div 
                          className={`bg-linear-to-r ${course.color} h-2.5 rounded-full transition-all duration-300`}
                          style={{ width: `${(course.progress / course.lessons) * 100}%` }}
                        />
                      </div>
                      <div className="flex gap-2 text-xs text-muted-foreground">
                        <span>📖 {course.chapters} capitole</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-4">
            <h3 className="text-2xl font-bold mb-4">⚡ Acțiuni Rapide</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link to="/practice">
                <Card className="cursor-pointer hover:shadow-md transition-all hover:scale-[1.02] border-2 border-primary/50">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">🎯</div>
                      <div>
                        <h4 className="font-bold">Practice Mode</h4>
                        <p className="text-xs text-muted-foreground">Exersează cu întrebări</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/quick-battle">
                <Card className="cursor-pointer hover:shadow-md transition-all hover:scale-[1.02] border-2 border-destructive/50">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">⚔️</div>
                      <div>
                        <h4 className="font-bold">Quick Battle</h4>
                        <p className="text-xs text-muted-foreground">Luptă 1v1 cu bot-ul</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/battle-royale">
                <Card className="cursor-pointer hover:shadow-md transition-all hover:scale-[1.02] border-2 border-orange-500/50">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">🏆</div>
                      <div>
                        <h4 className="font-bold">Battle Royale</h4>
                        <p className="text-xs text-muted-foreground">10 jucători, 1 câștigător</p>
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
