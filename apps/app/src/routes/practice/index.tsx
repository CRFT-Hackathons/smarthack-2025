// app/routes/practice-test.tsx
import React from "react";
import { createFileRoute, createRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

// --- Importă hook-ul de quiz ---
import { useGenerateQuiz } from "../api/helper/gemini";

// --- Importă componentele standard shadcn/ui ---
// Asigură-te că aceste căi sunt corecte pentru proiectul tău
import { Button } from "../../components/ui/8bit/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/8bit/card";
import { Checkbox } from "../../components/ui/8bit/checkbox";
import { Label } from "../../components/ui/8bit/label";
import { Input } from "../../components/ui/8bit/input";
import { Slider } from "../../components/ui/8bit/slider";

// --- Definirea Tipurilor (neschimbată) ---
interface Lesson {
  title: string;
  text: string;
  image: string | null;
}

interface QuizSuccessResponse {
  success: true;
  quiz: Array<{
    question: string;
    possibleAnswers: { id: number; text: string }[];
    correctAnswer: number;
  }>;
}
interface QuizErrorResponse {
  success: false;
  error: string;
}
type QuizApiResponse = QuizSuccessResponse | QuizErrorResponse;

// --- Componenta Principală a Paginii ---

function PracticeTestPage() {
  // Hook-ul pentru mutația de quiz
  const quizMutation = useGenerateQuiz();

  // --- State-ul Formularului ---
  const [selectedTitles, setSelectedTitles] = useState<Set<string>>(new Set());
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState(5);

  // State pentru a stoca răspunsul de la server
  const [quizApiResponse, setQuizApiResponse] =
    useState<QuizApiResponse | null>(null);

  // --- Încărcarea Datelor ---
  const {
    data: lessons,
    isLoading: isLoadingLessons,
    error: lessonsError,
  } = useQuery<Lesson[]>({
    queryKey: ["lessons"],
    queryFn: () =>
      fetch("/lessons.json").then((res) => {
        if (!res.ok) {
          throw new Error("Nu am putut încărca lessons.json");
        }
        return res.json();
      }),
  });

  /**
   * Handler pentru schimbarea checkbox-ului
   */
  const handleCheckboxChange = (title: string, isChecked: boolean) => {
    setSelectedTitles((prevSet) => {
      const newSet = new Set(prevSet);
      if (isChecked) {
        newSet.add(title);
      } else {
        newSet.delete(title);
      }
      return newSet;
    });
  };

  /**
   * Handler pentru trimiterea formularului
   */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setQuizApiResponse(null);

    if (selectedTitles.size === 0) {
      alert("Te rog selectează cel puțin o lecție.");
      return;
    }

    const selectedLessonTexts =
      lessons
        ?.filter((lesson) => selectedTitles.has(lesson.title))
        .map((lesson) => lesson.text) ?? [];

    quizMutation.mutate(
      {
        lessonTexts: selectedLessonTexts,
        numberOfQuestions: numQuestions,
        difficulty: difficulty,
      },
      {
        onSuccess: (data) => {
          setQuizApiResponse(data);
        },
        onError: (error) => {
          setQuizApiResponse({
            success: false,
            error:
              error.message ||
              "A apărut o eroare necunoscută la generarea quiz-ului.",
          });
        },
      }
    );
  };

  // --- Randare JSX ---

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Test de Antrenament
      </h1>

      <form onSubmit={handleSubmit}>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>1. Alege Lecțiile</CardTitle>
            <CardDescription>
              Selectează una sau mai multe lecții pe baza cărora să generezi
              testul.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingLessons && <p>Se încarcă lecțiile...</p>}
            {lessonsError && (
              <p className="text-red-500">
                Eroare la încărcarea lecțiilor: {lessonsError.message}
              </p>
            )}
            {lessons && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {lessons.map((lesson) => (
                  <div
                    key={lesson.title}
                    className="flex items-center space-x-2 p-2 border rounded-md"
                  >
                    <Checkbox
                      id={lesson.title}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(lesson.title, !!checked)
                      }
                    />
                    <Label htmlFor={lesson.title} className="cursor-pointer">
                      {lesson.title}
                    </Label>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Setează Opțiunile Testului</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="numQuestions">Număr de Întrebări</Label>
              <Input
                type="number"
                id="numQuestions"
                value={numQuestions}
                onChange={(e) => setNumQuestions(parseInt(e.target.value, 10))}
                min="1"
                max="20"
                required
              />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="difficulty">Dificultate: {difficulty}/10</Label>
              <Slider
                id="difficulty"
                value={[difficulty]}
                onValueChange={(value) => setDifficulty(value[0])}
                min={1}
                max={10}
                step={1}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              disabled={quizMutation.isPending || isLoadingLessons}
              className="w-full"
            >
              {quizMutation.isPending
                ? "Se generează testul..."
                : "Generează Testul"}
            </Button>
          </CardFooter>
        </Card>
      </form>

      {/* --- Secțiunea de Rezultate Quiz --- */}
      <div className="mt-8">
        <h3 className="text-2xl font-bold mb-4">Rezultat Test</h3>
        {quizMutation.isPending && (
          <Card>
            <CardContent className="p-6">
              <p>Se generează testul, te rog așteaptă...</p>
            </CardContent>
          </Card>
        )}

        {quizApiResponse && (
          <pre
            className={`p-4 rounded-md whitespace-pre-wrap ${
              quizApiResponse.success
                ? "bg-green-100 border-green-300"
                : "bg-red-100 border-red-300"
            } border`}
          >
            {JSON.stringify(quizApiResponse, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}

// Exportarea rutei pentru TanStack Router
export const Route = createFileRoute("/practice/")({
  component: PracticeTestPage,
});
