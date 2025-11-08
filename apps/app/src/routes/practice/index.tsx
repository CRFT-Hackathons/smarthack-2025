'use client';
import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useGenerateQuiz } from "~/routes/api/helper/gemini";
import { Button } from "~/components/ui/8bit/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/8bit/card";
import { Checkbox } from "~/components/ui/8bit/checkbox";
import { Label } from "~/components/ui/8bit/label";
import { Input } from "~/components/ui/8bit/input";
import { Slider } from "~/components/ui/8bit/slider";
import { Progress } from "~/components/ui/8bit/progress";
import { Alert, AlertTitle, AlertDescription } from "~/components/ui/8bit/alert";
import "~/components/ui/8bit/styles/retro.css";

// --- Types ---
interface Lesson {
  title: string;
  text: string;
  image: string | null;
}

interface Answer {
  id: number;
  text: string;
}

interface Question {
  question: string;
  possibleAnswers: Answer[];
  correctAnswer: number;
}

type GameStatus = "setup" | "loading" | "playing" | "results";

// --- Main Component ---
function PracticeTestPage() {
  const quizMutation = useGenerateQuiz();

  // Setup state
  const [selectedTitles, setSelectedTitles] = useState<Set<string>>(new Set());
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState(5);

  // Quiz state
  const [gameStatus, setGameStatus] = useState<GameStatus>("setup");
  const [quiz, setQuiz] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  // Load lessons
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (selectedTitles.size === 0) {
      alert("Te rog selectează cel puțin o lecție.");
      return;
    }

    setGameStatus("loading");
    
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
          if (data.success && data.quiz && data.quiz.length > 0) {
            setQuiz(data.quiz as Question[]);
            setCurrentQuestionIndex(0);
            setUserAnswers([]);
            setScore(0);
            setGameStatus("playing");
          } else {
            alert("Eroare: Nu s-a putut genera quiz-ul.");
            setGameStatus("setup");
          }
        },
        onError: (error) => {
          alert(`Eroare de rețea: ${error.message}`);
          setGameStatus("setup");
        },
      }
    );
  };

  const handleAnswer = (selectedAnswerId: number) => {
    const question = quiz[currentQuestionIndex];
    if (!question) return;

    const isCorrect = selectedAnswerId === question.correctAnswer;
    const newUserAnswers = [...userAnswers, selectedAnswerId];
    setUserAnswers(newUserAnswers);
    
    if (isCorrect) {
      setScore(score + 1);
    }

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex >= quiz.length) {
      setGameStatus("results");
    } else {
      setCurrentQuestionIndex(nextIndex);
    }
  };

  const resetQuiz = () => {
    setGameStatus("setup");
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setScore(0);
    setQuiz([]);
  };

  // --- Render Logic ---
  const renderContent = () => {
    switch (gameStatus) {
      case "setup":
        return (
          <form onSubmit={handleSubmit}>
            <Card>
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
            
            <div className="mt-6" />
            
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
                    onValueChange={(value) => setDifficulty(value[0] ?? 5)}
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
        );

      case "loading":
        return (
          <Card>
            <CardContent className="text-center p-8">
              <p className="text-lg font-semibold">
                Se generează întrebările...
              </p>
              <Progress value={undefined} className="mt-4" />
              <p className="text-sm text-muted-foreground mt-2">
                Te rog așteaptă...
              </p>
            </CardContent>
          </Card>
        );

      case "playing":
        if (!quiz[currentQuestionIndex]) return null;
        const currentQuestion = quiz[currentQuestionIndex];
        const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;
        
        return (
          <Card>
            <CardHeader>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Întrebarea {currentQuestionIndex + 1} din {quiz.length}</span>
                  <span>Scor: {score}/{currentQuestionIndex}</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
              <CardTitle className="text-2xl">{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.possibleAnswers.map((answer) => (
                  <Button
                    key={answer.id}
                    onClick={() => handleAnswer(answer.id)}
                    className="w-full h-auto min-h-16 whitespace-normal justify-start text-left"
                  >
                    {answer.text}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case "results":
        const percentage = Math.round((score / quiz.length) * 100);
        const passed = percentage >= 60;
        
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl text-center">
                Rezultatul Testului
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {passed ? (
                <Alert variant="default" className="text-center">
                  <AlertTitle className="text-2xl">Felicitări! </AlertTitle>
                  <AlertDescription className="text-lg mt-2 justify-items-center">
                    Ai trecut testul cu succes!
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert variant="destructive" className="text-center">
                  <AlertTitle className="text-2xl">Mai încearcă!</AlertTitle>
                  <AlertDescription className="text-lg text-center mt-2">
                    Ai nevoie de mai multă practică.
                  </AlertDescription>
                </Alert>
              )}

              <div className="text-center space-y-4">
                <div className="text-6xl font-bold">{percentage}%</div>
                <div className="text-xl">
                  Scor Final: {score} din {quiz.length} răspunsuri corecte
                </div>
                <Progress value={percentage} className="h-2" />
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4">Revizuire Răspunsuri:</h4>
                <div className="space-y-4">
                  {quiz.map((question, index) => {
                    const userAnswer = userAnswers[index];
                    const isCorrect = userAnswer === question.correctAnswer;
                    const userAnswerText = question.possibleAnswers.find(
                      (a) => a.id === userAnswer
                    )?.text || "N/A";
                    const correctAnswerText = question.possibleAnswers.find(
                      (a) => a.id === question.correctAnswer
                    )?.text || "N/A";

                    return (
                      <div
                        key={index}
                        className={`p-4 border-2 rounded ${
                          isCorrect
                            ? "border-green-500 bg-green-500/10"
                            : "border-red-500 bg-red-500/10"
                        }`}
                      >
                        <p className="font-semibold mb-2">
                          {index + 1}. {question.question}
                        </p>
                        <p className={isCorrect ? "text-green-600" : "text-red-600"}>
                          {isCorrect ? "✓" : "✗"} Răspunsul tău: {userAnswerText}
                        </p>
                        {!isCorrect && (
                          <p className="text-green-600">
                            ✓ Răspuns corect: {correctAnswerText}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={resetQuiz} className="w-full justify-items-center">
              Încearcă din nou
              </Button>
            </CardFooter>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold text-center mb-8 retro">
        Test de Antrenament
      </h1>
      {renderContent()}
    </div>
  );
}

export const Route = createFileRoute("/practice/")({
  component: PracticeTestPage,
});
