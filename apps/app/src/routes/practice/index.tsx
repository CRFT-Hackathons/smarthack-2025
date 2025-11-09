"use client";
import React from "react";
// --- MODIFICARE: Importă 'useNavigate' ---
import { createFileRoute, useNavigate } from "@tanstack/react-router";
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
import { Label } from "~/components/ui/8bit/label";
import { Progress } from "~/components/ui/8bit/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/8bit/select";
import DifficultySelect, {
  type Difficulty,
} from "~/components/ui/8bit/blocks/difficulty-select";
import GameOver from "~/components/ui/8bit/blocks/game-over";
import { toast } from "~/components/ui/8bit/toast";
import "~/components/ui/8bit/styles/retro.css";
import PixelarticonsPlus from "~icons/pixelarticons/plus";
// --- IMPORTĂM useStats ---
import { useStats } from "~/hooks/use-stats";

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

type GameStatus = "setup" | "loading" | "playing" | "gameOver" | "results";

// --- Main Component ---
function PracticeTestPage() {
  const quizMutation = useGenerateQuiz();

  // --- MODIFICARE: Inițializează 'navigate' ---
  const navigate = useNavigate();

  const { stats, incrementPracticeSessions, addMistakenQuestion } = useStats();

  // Setup state
  const [selectedTitles, setSelectedTitles] = useState<Set<string>>(new Set());
  const [currentDropdownLesson, setCurrentDropdownLesson] =
    useState<string>("");
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [isShaking, setIsShaking] = useState(false);
  const [shakeVariant, setShakeVariant] = useState<1 | 2 | 3>(1);

  // Convert difficulty to numeric value for API
  const getDifficultyNumber = (diff: Difficulty): number => {
    switch (diff) {
      case "easy":
        return 3;
      case "normal":
        return 5;
      case "hard":
        return 8;
      default:
        return 5;
    }
  };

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
          throw new Error("Could not load lessons.json");
        }
        return res.json();
      }),
  });

  const handleAddLesson = () => {
    if (currentDropdownLesson && !selectedTitles.has(currentDropdownLesson)) {
      setSelectedTitles((prevSet) =>
        new Set(prevSet).add(currentDropdownLesson)
      );
      setCurrentDropdownLesson("");
    }
  };

  const handleRemoveLesson = (title: string) => {
    setSelectedTitles((prevSet) => {
      const newSet = new Set(prevSet);
      newSet.delete(title);
      return newSet;
    });
  };

  const handleClearAll = () => {
    setSelectedTitles(new Set());
  };

  const triggerShake = () => {
    // Randomly select a shake variant (1, 2, or 3)
    const randomVariant = (Math.floor(Math.random() * 3) + 1) as 1 | 2 | 3;
    setShakeVariant(randomVariant);
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (selectedTitles.size === 0) {
      toast("Te rog selectează cel puțin o lecție.");
      return;
    }

    setGameStatus("loading");

    // --- ÎNREGISTRĂM SESIUNEA DE PRACTICĂ ---
    incrementPracticeSessions();

    const selectedLessonTexts =
      lessons
        ?.filter((lesson) => selectedTitles.has(lesson.title))
        .map((lesson) => lesson.text) ?? [];

    quizMutation.mutate(
      {
        lessonTexts: selectedLessonTexts,
        numberOfQuestions: numQuestions,
        difficulty: getDifficultyNumber(difficulty),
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
            alert("Error: Could not generate quiz.");
            setGameStatus("setup");
          }
        },
        onError: (error) => {
          alert(`Network error: ${error.message}`);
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
    } else {
      // --- ÎNREGISTRĂM ÎNTREBAREA GREȘITĂ ---
      addMistakenQuestion(question);
    }

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex >= quiz.length) {
      setGameStatus("gameOver");
    } else {
      setCurrentQuestionIndex(nextIndex);
    }
  };

  const viewResults = () => {
    setGameStatus("results");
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
                <CardTitle>1. Choose Lessons</CardTitle>
                <CardDescription>
                  Select one or more lessons to generate the test from.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingLessons && <p>Loading lessons...</p>}
                {lessonsError && (
                  <p className="text-red-500">
                    Error loading lessons: {lessonsError.message}
                  </p>
                )}
                {lessons && (
                  <div className="space-y-5">
                    {/* Dropdown pentru selectare lecție */}
                    <div className="flex gap-4 w-full">
                      <div className="flex-1">
                        <Select
                          value={currentDropdownLesson}
                          onValueChange={setCurrentDropdownLesson}
                        >
                          <SelectTrigger className="h-12 text-base font-medium w-full max-w-[675px]">
                            <SelectValue placeholder="📖 Select a lesson..." />
                          </SelectTrigger>
                          <SelectContent
                            position="popper"
                            className="max-w-[600px]"
                            sideOffset={5}
                          >
                            {lessons.map((lesson: Lesson) => (
                              <SelectItem
                                key={lesson.title}
                                value={lesson.title}
                                className="text-base py-2"
                                disabled={selectedTitles.has(lesson.title)}
                              >
                                {selectedTitles.has(lesson.title)
                                  ? "✓ "
                                  : "📖 "}
                                {lesson.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Button
                        type="button"
                        onClick={handleAddLesson}
                        disabled={
                          !currentDropdownLesson ||
                          selectedTitles.has(currentDropdownLesson)
                        }
                        className="shrink-0 h-12"
                      >
                        <PixelarticonsPlus className="size-4" />
                        Add
                      </Button>
                    </div>

                    {/* Lista lecțiilor selectate */}
                    {selectedTitles.size > 0 && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <Label className="text-sm font-semibold">
                            Selected lessons ({selectedTitles.size})
                          </Label>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handleClearAll}
                            className="text-xs"
                          >
                            Clear all
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {Array.from(selectedTitles).map((title) => (
                            <div
                              key={title}
                              className="flex items-start justify-between gap-2 p-3 border-2 border-primary bg-primary/10 rounded-md"
                            >
                              <span className="text-sm font-medium flex-1 wrap-break-word">
                                📖 {title}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveLesson(title)}
                                className="shrink-0 h-6 w-6 p-0"
                              >
                                ✕
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="mt-8" />

            <Card>
              <CardHeader className="text-center">
                <CardTitle>2. Set Test Options</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-6">
                <div className="flex flex-col items-center gap-2 w-full max-w-sm">
                  <Label
                    htmlFor="numQuestions"
                    className="text-lg font-semibold"
                  >
                    Number of Questions
                  </Label>
                  <div className="flex items-center gap-4 w-full justify-center">
                    <Button
                      type="button"
                      onClick={() => {
                        setNumQuestions(Math.max(5, numQuestions - 1));
                        triggerShake();
                      }}
                      className="w-12 h-12 text-2xl"
                      disabled={numQuestions <= 5}
                    >
                      −
                    </Button>
                    <div className="text-3xl font-bold retro min-w-16 text-center">
                      {numQuestions}
                    </div>
                    <Button
                      type="button"
                      onClick={() => {
                        setNumQuestions(Math.min(20, numQuestions + 1));
                        triggerShake();
                      }}
                      className="w-12 h-12 text-2xl"
                      disabled={numQuestions >= 20}
                    >
                      +
                    </Button>
                  </div>
                </div>

                <div className="flex justify-center items-center w-full max-w-sm">
                  <DifficultySelect
                    value={difficulty}
                    onChange={setDifficulty}
                    title="Difficulty"
                    vertical={false}
                    className="flex justify-center items-center"
                  />
                </div>
              </CardContent>
              <CardFooter className="flex justify-center">
                <Button
                  type="submit"
                  disabled={quizMutation.isPending || isLoadingLessons}
                  className="w-full max-w-sm"
                >
                  {quizMutation.isPending
                    ? "Generating test..."
                    : "Generate Test"}
                </Button>
              </CardFooter>
            </Card>
          </form>
        );

      case "loading":
        return (
          <Card>
            <CardContent className="text-center p-8">
              <p className="text-lg font-semibold">Generating questions...</p>
              <Progress value={undefined} className="mt-4" />
              <p className="text-sm text-muted-foreground mt-2">
                Please wait...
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
                  <span>
                    Question {currentQuestionIndex + 1} of {quiz.length}
                  </span>
                  <span>
                    Score: {score}/{currentQuestionIndex}
                  </span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
              <CardTitle className="text-2xl">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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

      case "gameOver": {
        const percentage = Math.round((score / quiz.length) * 100);
        const passed = percentage >= 60;

        return (
          <GameOver
            title={passed ? "🎉 Congratulations! 🎉" : "📚 Try Again! 📚"}
            score={score}
            total={quiz.length}
            percentage={percentage}
            showProgress={true}
            onRetry={resetQuiz}
            onViewResults={viewResults}
          />
        );
      }

      case "results": {
        const percentage = Math.round((score / quiz.length) * 100);

        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl text-center">
                📊 Detailed Review
              </CardTitle>
              <CardDescription className="text-center text-lg mt-2">
                Score: {score}/{quiz.length} ({percentage}%)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-5">
                {quiz.map((question, index) => {
                  const userAnswer = userAnswers[index];
                  const isCorrect = userAnswer === question.correctAnswer;
                  const userAnswerText =
                    question.possibleAnswers.find((a) => a.id === userAnswer)
                      ?.text || "N/A";
                  const correctAnswerText =
                    question.possibleAnswers.find(
                      (a) => a.id === question.correctAnswer
                    )?.text || "N/A";

                  return (
                    <div
                      key={index}
                      className={`p-4 border-[3px] rounded ${
                        isCorrect
                          ? "border-green-500 bg-green-500/10"
                          : "border-red-500 bg-red-500/10"
                      }`}
                    >
                      <p className="font-semibold mb-2">
                        {index + 1}. {question.question}
                      </p>
                      <p
                        className={
                          isCorrect ? "text-green-600" : "text-red-600"
                        }
                      >
                        {isCorrect ? "✓" : "✗"} Your answer: {userAnswerText}
                      </p>
                      {!isCorrect && (
                        <p className="text-green-600">
                          ✓ Correct answer: {correctAnswerText}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={resetQuiz} className="w-full">
                🔄 Try Again
              </Button>
            </CardFooter>
          </Card>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div
      className={`max-w-4xl mx-auto p-6 md:p-8 ${
        isShaking ? `animate-shake-${shakeVariant}` : ""
      }`}
    >
      <h1 className="text-4xl font-bold text-center mb-10 retro">
        Practice Test
      </h1>

      {/* --- CARD NOU PENTRU RELEARN --- */}
      {stats.mistakenQuestions.length > 0 && (
        <Card className=" border-4 bg-yellow-100/10 dark:bg-yellow-900/20">
          <CardHeader>
            <CardTitle className="text-xl retro text-yellow-500">
              🔥 Modul Revizuire 🔥
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg">
              Ai{" "}
              <strong className="font-bold retro">
                {stats.mistakenQuestions.length}
              </strong>{" "}
              {stats.mistakenQuestions.length === 1 ? "întrebare" : "întrebări"}{" "}
              la care ai greșit. Vrei să le exersezi?
            </p>
          </CardContent>
          <CardFooter>
            {/* --- MODIFICARE: Folosim 'useNavigate' în loc de 'Link' --- */}
            <Button
              className="w-full"
              variant="secondary"
              onClick={() => navigate({ to: "/relearn" })} // <-- Calea corectă, fără slash la sfârșit
            >
              Mergi la Sesiunea de Revizuire
            </Button>
          </CardFooter>
        </Card>
      )}
      {/* --- SFÂRȘIT CARD NOU --- */}
      <div className="mt-8" />
      {renderContent()}
    </div>
  );
}

export const Route = createFileRoute("/practice/")({
  component: PracticeTestPage,
});
