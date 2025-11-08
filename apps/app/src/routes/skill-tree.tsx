import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SkillTree } from "~/components/skill-tree";

// Example data structure
const skillTreeData = {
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

function SkillTreePage() {
  const [completedSubchapters, setCompletedSubchapters] = useState<Set<string>>(
    new Set(["chapter-capitolul_1-sub-0", "chapter-capitolul_1-sub-1"])
  );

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

  return (
    <div className="w-full h-screen flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Arbore de Competențe - Matematică
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Click pe subcapitole pentru a le marca ca finalizate • Progresie verticală pe coloane
        </p>
      </div>
      <div className="flex-2">
        <SkillTree
          data={skillTreeData}
          onSubchapterClick={handleSubchapterClick}
          completedSubchapters={completedSubchapters}
          
        />
      </div>
    </div>
  );
}

export const Route = createFileRoute("/skill-tree")({
  component: SkillTreePage,
});

