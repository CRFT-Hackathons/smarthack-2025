import { createFileRoute } from "@tanstack/react-router";
import PlayerProfileCard from "~/components/ui/8bit/blocks/player-profile-card";
import { QuestLog } from "~/components/ui/8bit/quest-log";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/8bit/card";

function ProfilePage() {
  // Sample player data
  const playerData = {
    playerName: "DragonSlayer",
    avatarSrc: "/placeholder-avatar.png",
    avatarFallback: "DS",
    level: 15,
    playerClass: "Warrior",
    stats: {
      health: {
        current: 850,
        max: 1000,
      },
      mana: {
        current: 320,
        max: 500,
      },
      experience: {
        current: 2400,
        max: 3000,
      },
    },
    customStats: [
      {
        label: "Strength",
        value: 45,
        max: 100,
        color: "bg-red-500",
        variant: "retro" as const,
      },
      {
        label: "Intelligence",
        value: 32,
        max: 100,
        color: "bg-blue-500",
        variant: "retro" as const,
      },
      {
        label: "Agility",
        value: 68,
        max: 100,
        color: "bg-green-500",
        variant: "retro" as const,
      },
    ],
  };

  // Sample quests data
  const quests = [
    {
      id: "quest-1",
      title: "Complete Mathematics Chapter 1",
      description:
        "Finish all lessons in the Natural Numbers chapter. Learn about division with remainder, divisibility of natural numbers, and GCD & LCM calculations.",
      shortDescription: "Finish all lessons in Natural Numbers chapter",
      status: "active" as const,
    },
    {
      id: "quest-2",
      title: "Master Geometry Basics",
      description:
        "Study angles, parallel and perpendicular lines, and triangles. Complete all exercises and quizzes to unlock the next chapter.",
      shortDescription: "Study angles, lines, and triangles",
      status: "active" as const,
    },
    {
      id: "quest-3",
      title: "Practice Integer Operations",
      description:
        "Complete 50 practice problems involving addition, subtraction, multiplication, and division of integers.",
      shortDescription: "Complete 50 integer problems",
      status: "completed" as const,
    },
    {
      id: "quest-4",
      title: "Weekly Challenge: Fractions",
      description:
        "Solve the weekly challenge involving ordinary fractions. Compare, order, and perform operations with fractions to earn bonus XP.",
      shortDescription: "Solve weekly fractions challenge",
      status: "pending" as const,
    },
    {
      id: "quest-5",
      title: "Study Group Session",
      description:
        "Join a study group session this week to collaborate with other students on solving complex math problems.",
      shortDescription: "Join study group",
      status: "pending" as const,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-background p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-foreground retro mb-2">
            Player Profile
          </h1>
          <p className="text-muted-foreground">
            Track your progress, stats, and active quests
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Player Profile */}
          <div className="lg:col-span-1">
            <PlayerProfileCard
              {...playerData}
              showLevel={true}
              showHealth={true}
              showMana={true}
              showExperience={true}
            />

            {/* Additional Stats Card */}
            <Card className="w-full max-w-md mt-8">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-bold">Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Quests Completed</span>
                    <span className="text-[9px] sm:text-xs text-muted-foreground retro">
                      23
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Days Active</span>
                    <span className="text-[9px] sm:text-xs text-muted-foreground retro">
                      45
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Total XP Earned</span>
                    <span className="text-[9px] sm:text-xs text-muted-foreground retro">
                      12,450
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Chapters Mastered</span>
                    <span className="text-[9px] sm:text-xs text-muted-foreground retro">
                      5
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Quest Log */}
          <div className="lg:col-span-2">
            <QuestLog
              quests={quests}
              showEmptyState={true}
              emptyStateMessage="No quests available. Start learning to unlock new quests!"
            />

            {/* Recent Activity */}
            <Card className="mt-8 w-full">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-bold">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Completed lesson: CMMDC și CMMMC</span>
                    <span className="text-[9px] sm:text-xs text-muted-foreground retro">
                      2h ago
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Earned 50 XP from quiz completion</span>
                    <span className="text-[9px] sm:text-xs text-muted-foreground retro">
                      5h ago
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Unlocked achievement: Quick Learner</span>
                    <span className="text-[9px] sm:text-xs text-muted-foreground retro">
                      1d ago
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Started new chapter: Numere întregi</span>
                    <span className="text-[9px] sm:text-xs text-muted-foreground retro">
                      2d ago
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

