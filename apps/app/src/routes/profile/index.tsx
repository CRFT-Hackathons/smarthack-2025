import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import PlayerProfileCard from "~/components/ui/8bit/blocks/player-profile-card";
import { QuestLog } from "~/components/ui/8bit/quest-log";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/8bit/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "~/components/ui/8bit/tabs";
import { SkillTree } from "~/components/skill-tree";
import "~/components/ui/8bit/styles/retro.css";

function ProfilePage() {
  const [completedSubchapters, setCompletedSubchapters] = useState<Set<string>>(
    new Set(["chapter-capitolul_1-sub-0", "chapter-capitolul_1-sub-1"])
  );

  // Skill tree data
  const mathematicsData = {
    matematica: {
      capitolul_1: {
        titlu: "Numere naturale",
        subcapitole: [
          {
            titlu: "Împărțirea cu rest",
            descriere: "Definiție, teorema împărțirii cu rest, proprietăți.",
          },
          {
            titlu: "Divizibilitatea numerelor naturale",
            descriere: "Divizori, multipli, criterii de divizibilitate (cu 2, 3, 5, 9, 10).",
          },
          {
            titlu: "CMMDC și CMMMC",
            descriere: "Cel mai mare divizor comun, cel mai mic multiplu comun, metode de calcul.",
          },
        ],
      },
      capitolul_2: {
        titlu: "Numere întregi",
        subcapitole: [
          {
            titlu: "Mulțimea numerelor întregi",
            descriere: "Definiție, reprezentare pe axa numerelor, modul.",
          },
          {
            titlu: "Adunarea și scăderea numerelor întregi",
            descriere: "Reguli de calcul, proprietăți.",
          },
          {
            titlu: "Înmulțirea și împărțirea numerelor întregi",
            descriere: "Reguli de calcul, proprietăți.",
          },
        ],
      },
      capitolul_3: {
        titlu: "Fracții ordinare",
        subcapitole: [
          {
            titlu: "Noțiunea de fracție ordinară",
            descriere: "Definiție, reprezentare, fracții echivalente.",
          },
          {
            titlu: "Compararea și ordonarea fracțiilor",
            descriere: "Metode de comparare, reducerea la același numitor.",
          },
          {
            titlu: "Operații cu fracții ordinare",
            descriere: "Adunarea, scăderea, înmulțirea, împărțirea.",
          },
        ],
      },
      capitolul_4: {
        titlu: "Geometrie",
        subcapitole: [
          {
            titlu: "Unghiuri",
            descriere:
              "Definiție, clasificare, măsura unghiurilor, unghiuri adiacente, complementare, suplementare.",
          },
          {
            titlu: "Drepte paralele și perpendiculare",
            descriere: "Definiție, proprietăți, criterii de paralelism/perpendicularitate.",
          },
          {
            titlu: "Triunghiul",
            descriere:
              "Definiție, clasificare, suma măsurilor unghiurilor, perimetrul și aria.",
          },
        ],
      },
    },
  };

  const handleSubchapterClick = (subchapterId: string) => {
    setCompletedSubchapters((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(subchapterId)) {
        newSet.delete(subchapterId);
      } else {
        newSet.add(subchapterId);
      }
      return newSet;
    });
  };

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
    <div className="w-full min-h-screen p-6 sm:p-8 lg:p-12">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start h-full">
          {/* Left Column - Player Profile */}
          <div className="lg:col-span-1 flex flex-col h-full">
            <PlayerProfileCard
              {...playerData}
              showLevel={true}
              showHealth={true}
              showMana={true}
              showExperience={true}
            />

            {/* Additional Stats Card */}
           
          </div>

          {/* Right Column - Quest Log */}
          <div className="lg:col-span-2 flex flex-col">
            <QuestLog
              quests={quests}
              showEmptyState={true}
              emptyStateMessage="No quests available. Start learning to unlock new quests!"
            />

            {/* Recent Activity */}
            
          </div>
        </div>

        {/* Skill Tree Preview Section */}
        <div className="mt-12">
          <Card className="w-full gap-0!">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold mb-4">Skill Trees</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs defaultValue="mathematics" className="w-full" font="retro">
                <TabsList className="w-full justify-start px-6 mb-6">
                  <TabsTrigger value="mathematics" className="retro">
                    Mathematics
                  </TabsTrigger>
                  <TabsTrigger value="science" className="retro">
                    Science
                  </TabsTrigger>
                  <TabsTrigger value="language" className="retro">
                    Language
                  </TabsTrigger>
                  <TabsTrigger value="history" className="retro">
                    History
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="mathematics" className="mt-0">
                  <div className="h-[600px] w-full">
                    <SkillTree 
                      data={mathematicsData}
                      onSubchapterClick={handleSubchapterClick}
                      completedSubchapters={completedSubchapters}
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="science" className="mt-0">
                  <div className="h-[600px] w-full flex items-center justify-center text-muted-foreground">
                    <p className="retro">Science skill tree coming soon...</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="language" className="mt-0">
                  <div className="h-[600px] w-full flex items-center justify-center text-muted-foreground">
                    <p className="retro">Language skill tree coming soon...</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="history" className="mt-0">
                  <div className="h-[600px] w-full flex items-center justify-center text-muted-foreground">
                    <p className="retro">History skill tree coming soon...</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/profile/")({
  component: ProfilePage,
});

