import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import PlayerProfileCard from "~/components/ui/8bit/blocks/player-profile-card";
import { QuestLog } from "~/components/ui/8bit/quest-log";
import {
  Card,
  CardContent,
  // CardFooter a fost eliminat din acest import
  CardHeader,
  CardTitle,
} from "~/components/ui/8bit/card";
// Button nu mai este necesar aici, l-am eliminat
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "~/components/ui/8bit/tabs";
import { SkillTree } from "~/components/skill-tree";
import "~/components/ui/8bit/styles/retro.css";

// --- IMPORTĂM NOUL HOOK DE STATISTICI ---
import { useStats } from "~/hooks/use-stats";
import React from "react";

function ProfilePage() {
  const [completedSubchapters, setCompletedSubchapters] = useState<Set<string>>(
    new Set(["chapter-capitolul_1-sub-0", "chapter-capitolul_1-sub-1"])
  );

  // Completed subchapters for science (Physics) - 70% completion (9 out of 12)
  const [completedScienceSubchapters, setCompletedScienceSubchapters] = useState<Set<string>>(
    new Set([
      "chapter-capitolul_1-sub-0", // Corpuri fizice și fenomene fizice
      "chapter-capitolul_1-sub-1", // Mărimi fizice și unități de măsură
      "chapter-capitolul_1-sub-2", // Erori de măsurare
      "chapter-capitolul_2-sub-0", // Mișcarea și repausul
      "chapter-capitolul_2-sub-1", // Viteza și accelerația
      "chapter-capitolul_2-sub-2", // Forțe și echilibru
      "chapter-capitolul_3-sub-0", // Temperatura și căldura
      "chapter-capitolul_3-sub-1", // Dilatarea termică
      "chapter-capitolul_3-sub-2", // Schimbări de stare de agregare
    ])
  );

  // --- INIȚIALIZĂM HOOK-UL DE STATISTICI ---
  // Am eliminat funcțiile de resetare, deoarece nu mai sunt folosite
  const { stats } = useStats();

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
            descriere:
              "Divizori, multipli, criterii de divizibilitate (cu 2, 3, 5, 9, 10).",
          },
          {
            titlu: "CMMDC și CMMMC",
            descriere:
              "Cel mai mare divizor comun, cel mai mic multiplu comun, metode de calcul.",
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
            descriere:
              "Definiție, proprietăți, criterii de paralelism/perpendicularitate.",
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

  // Science (Physics) skill tree data
  const scienceData = {
    fizica: {
      capitolul_1: {
        titlu: "Concepte de bază în fizică",
        subcapitole: [
          {
            titlu: "Corpuri fizice și fenomene fizice",
            descriere: "Definiție, stări de agregare, clasificarea fenomenelor fizice.",
          },
          {
            titlu: "Mărimi fizice și unități de măsură",
            descriere: "Sistemul Internațional, măsurarea directă și indirectă.",
          },
          {
            titlu: "Erori de măsurare",
            descriere: "Tipuri de erori, surse, calculul erorilor.",
          },
        ],
      },
      capitolul_2: {
        titlu: "Fenomene mecanice",
        subcapitole: [
          {
            titlu: "Mișcarea și repausul",
            descriere: "Definiție, relativitatea mișcării, traiectorie.",
          },
          {
            titlu: "Viteza și accelerația",
            descriere: "Tipuri de mișcare, calcul, reprezentare grafică.",
          },
          {
            titlu: "Forțe și echilibru",
            descriere: "Forța, principiile mecanicii, echilibrul corpurilor.",
          },
        ],
      },
      capitolul_3: {
        titlu: "Fenomene termice",
        subcapitole: [
          {
            titlu: "Temperatura și căldura",
            descriere: "Scara Celsius, echilibru termic, transfer de căldură.",
          },
          {
            titlu: "Dilatarea termică",
            descriere: "Dilatarea liniară, de suprafață și de volum.",
          },
          {
            titlu: "Schimbări de stare de agregare",
            descriere: "Topire, solidificare, vaporizare, condensare.",
          },
        ],
      },
      capitolul_4: {
        titlu: "Fenomene electrice și optice",
        subcapitole: [
          {
            titlu: "Curentul electric",
            descriere: "Definiție, intensitate, tensiune, rezistență.",
          },
          {
            titlu: "Legea lui Ohm",
            descriere: "Circuit electric simplu, aplicații.",
          },
          {
            titlu: "Lumina și propagarea ei",
            descriere: "Surse de lumină, reflexie, refracție.",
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

  const handleScienceSubchapterClick = (subchapterId: string) => {
    setCompletedScienceSubchapters((prev: Set<string>) => {
      const newSet = new Set(prev);
      if (newSet.has(subchapterId)) {
        newSet.delete(subchapterId);
      } else {
        newSet.add(subchapterId);
      }
      return newSet;
    });
  };

  // Sample player data (neschimbat)
  const playerData = {
    playerName: "David Avram",
    nickname: "elpepe777",
    avatarSrc: "/placeholder-avatar.png",
    avatarFallback: "DS",
    level: 15,
    playerClass: "Knight",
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

  // Sample quests data (neschimbat)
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
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start h-full">
        {/* --- COLOANA 1: PROFIL + STATISTICI --- */}
        <div className="lg:col-span-1 flex flex-col h-full gap-8">
          <PlayerProfileCard
            {...playerData}
            showLevel={true}
            showHealth={true}
            showMana={true}
            showExperience={true}
          />

          {/* --- SECȚIUNEA DE STATISTICI ACTUALIZATĂ --- */}
          {/* <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl retro">📊 Statistici</CardTitle>
            </CardHeader>
            {/* Am folosit grid grid-cols-2 pentru aliniere */}
            {/* <CardContent className="grid grid-cols-2 gap-x-4 gap-y-5 text-lg">
              <span className="text-muted-foreground">Sesiuni Practică:</span>
              <span className="font-bold retro text-xl justify-self-end">
                {stats.practiceSessions}
              </span>

              <span className="text-muted-foreground">Bătălii Jucate:</span>
              <span className="font-bold retro text-xl justify-self-end">
                {stats.battlesHad}
              </span>

              <span className="text-muted-foreground">Lecții Completate:</span>
              <span className="font-bold retro text-xl justify-self-end">
                {stats.lessonsCompleted}
              </span>

              <span className="text-muted-foreground">Întrebări Greșite:</span>
              <span className="font-bold retro text-xl justify-self-end">
                {stats.mistakenQuestions.length}
              </span>
            </CardContent>
            {/* CardFooter a fost eliminat complet */}
         {/* </Card> */}
          {/* --- SFÂRȘIT SECȚIUNE STATISTICI --- */}
        </div>

        {/* --- COLOANA 2: QUEST LOG (NESCHIMBAT) --- */}
        <div className="lg:col-span-2 flex flex-col">
          <QuestLog
            quests={quests}
            showEmptyState={true}
            emptyStateMessage="No quests available. Start learning to unlock new quests!"
          />
        </div>
      </div>

      {/* --- SKILL TREE (NESCHIMBAT) --- */}
      <div className="mt-12">
        <Card className="w-full gap-0!">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-bold mb-4">
              Skill Trees
            </CardTitle>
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
                <div className="h-[600px] w-full">
                  <SkillTree
                    data={scienceData}
                    onSubchapterClick={handleScienceSubchapterClick}
                    completedSubchapters={completedScienceSubchapters}
                  />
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
  );
}

export const Route = createFileRoute("/profile/")({
  component: ProfilePage,
});
