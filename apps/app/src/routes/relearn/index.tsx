// app/routes/relearn.tsx
"use client";
import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/8bit/card";
import { Button } from "~/components/ui/8bit/button";
import { Progress } from "~/components/ui/8bit/progress";
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "~/components/ui/8bit/alert";
import "~/components/ui/8bit/styles/retro.css";

// --- Importăm hook-ul de statistici ---
import { useStats, type MistakenQuestion } from "~/hooks/use-stats";
import { toast } from "~/components/ui/8bit/toast";

type GameStatus = "idle" | "playing" | "finished";

// --- Componenta Principală ---
function RelearnPage() {
  // --- Inițializăm hook-ul de statistici ---
  const { stats, removeMistakenQuestion, incrementPracticeSessions } =
    useStats();

  // Starea pentru sesiunea curentă
  const [sessionQuestions, setSessionQuestions] = useState<MistakenQuestion[]>(
    []
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [gameStatus, setGameStatus] = useState<GameStatus>("idle");

  // Starea pentru întrebarea curentă
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(
    null
  );

  // Când componenta se încarcă, setează întrebările sesiunii
  useEffect(() => {
    setSessionQuestions(stats.mistakenQuestions);
  }, [stats.mistakenQuestions]);

  const handleStartSession = () => {
    if (sessionQuestions.length === 0) {
      toast("Nu ai nicio întrebare de revizuit!");
      return;
    }
    // Înregistrăm ca o sesiune de practică
    incrementPracticeSessions();

    // Amestecăm întrebările
    setSessionQuestions((prev) => [...prev].sort(() => Math.random() - 0.5));

    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setGameStatus("playing");
  };

  /**
   * --- MODIFICAT: Doar înregistrează răspunsul ---
   * Nu mai trece automat la următoarea întrebare.
   */
  const handleAnswer = (selectedAnswerId: number) => {
    if (selectedAnswer !== null) return; // A fost deja ales un răspuns

    const question = sessionQuestions[currentQuestionIndex];
    if (!question) return;

    const isCorrect = selectedAnswerId === question.correctAnswer;
    setSelectedAnswer(selectedAnswerId); // Blochează butoanele

    if (isCorrect) {
      setFeedback("correct");
      // Elimină întrebarea din starea globală (folosind hook-ul)
      removeMistakenQuestion(question.question);
    } else {
      setFeedback("incorrect");
      toast("Răspuns greșit. Întrebarea va rămâne în listă.");
    }
    // Gata. Așteaptă ca utilizatorul să apese "Continuă".
  };

  /**
   * --- NOU: Funcție pentru butonul "Continuă" ---
   */
  const handleNextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex >= sessionQuestions.length) {
      setGameStatus("finished");
    } else {
      // Resetează starea pentru noua întrebare
      setCurrentQuestionIndex(nextIndex);
      setSelectedAnswer(null);
      setFeedback(null);
    }
  };

  const resetSession = () => {
    // Reîncarcă lista de întrebări
    // (cele la care s-a răspuns corect vor fi dispărut)
    setSessionQuestions(stats.mistakenQuestions);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setGameStatus("idle");
  };

  // --- Randarea conținutului ---

  // Starea 1: Nu sunt întrebări greșite
  if (stats.mistakenQuestions.length === 0 && gameStatus === "idle") {
    return (
      <div className="max-w-3xl mx-auto p-4 md:p-8">
        <h1 className="text-4xl font-bold text-center mb-8 retro">
          Revizuire Greșeli
        </h1>
        <Card>
          <CardContent className="p-8 text-center space-y-4">
            <h2 className="text-3xl font-bold">🎉 Felicitări! 🎉</h2>
            <p className="text-lg text-muted-foreground">
              Nu ai nicio întrebare în lista de revizuire. Ai răspuns corect la
              tot!
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Starea 2: Sesiunea s-a terminat
  if (gameStatus === "finished") {
    return (
      <div className="max-w-3xl mx-auto p-4 md:p-8">
        <h1 className="text-4xl font-bold text-center mb-8 retro">
          Revizuire Greșeli
        </h1>
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl text-center">
              Sesiune Termninată!
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 text-center space-y-4">
            <p className="text-lg">Ai terminat sesiunea de revizuire.</p>
            {stats.mistakenQuestions.length > 0 ? (
              <p className="text-muted-foreground">
                Ți-au mai rămas {stats.mistakenQuestions.length} întrebări
                greșite.
              </p>
            ) : (
              <p className="text-green-500 font-bold">
                Ai răspuns corect la toate întrebările! Lista este goală!
              </p>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={resetSession} className="w-full">
              {stats.mistakenQuestions.length > 0
                ? "Continuă Revizuirea"
                : "Înapoi"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  // Starea 3: Sesiunea este în desfășurare
  if (gameStatus === "playing") {
    const question = sessionQuestions[currentQuestionIndex];
    if (!question) return null; // Siguranță

    const progress =
      ((currentQuestionIndex + 1) / sessionQuestions.length) * 100;

    return (
      <div className="max-w-3xl mx-auto p-4 md:p-8">
        <h1 className="text-4xl font-bold text-center mb-8 retro">
          Revizuire Greșeli
        </h1>
        <Card>
          <CardHeader>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>
                  Întrebarea {currentQuestionIndex + 1} /{" "}
                  {sessionQuestions.length}
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
            <CardTitle className="text-2xl">{question.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {question.possibleAnswers.map((answer) => (
                <Button
                  key={answer.id}
                  variant={
                    selectedAnswer === answer.id // Arată selecția
                      ? feedback === "correct"
                        ? "default" // Verde dacă e corect (using default instead of success)
                        : "destructive" // Roșu dacă e greșit
                      : "default" // Normal dacă nu e selectat
                  }
                  onClick={() => handleAnswer(answer.id)}
                  disabled={selectedAnswer !== null} // Dezactivează TOATE după un răspuns
                  className="w-full h-auto min-h-16 whitespace-normal justify-center text-center px-8 py-4"
                >
                  {answer.text}
                </Button>
              ))}
            </div>

            {/* --- MODIFICARE: Feedback-ul și Butonul "Continuă" --- */}
            {feedback && (
              <div className="pt-4 space-y-4">
                <Alert
                  variant={feedback === "correct" ? "default" : "destructive"}
                  className="mt-4"
                >
                  <AlertTitle>
                    {feedback === "correct" ? "Corect!" : "Greșit!"}
                  </AlertTitle>
                  <AlertDescription>
                    {feedback === "correct"
                      ? "Această întrebare va fi eliminată din listă."
                      : "Răspunsul corect era: " +
                        question.possibleAnswers.find(
                          (a) => a.id === question.correctAnswer
                        )?.text}
                  </AlertDescription>
                </Alert>
                <Button onClick={handleNextQuestion} className="w-full">
                  {currentQuestionIndex + 1 >= sessionQuestions.length
                    ? "Vezi Rezultatele"
                    : "Următoarea Întrebare"}
                </Button>
              </div>
            )}
            {/* --- SFÂRȘIT MODIFICARE --- */}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Starea 4: Idle (Ecranul de start)
  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold text-center mb-8 retro">
        Revizuire Greșeli
      </h1>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl text-center">
            Sesiune de Practică
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 text-center space-y-4">
          <p className="text-2xl font-bold retro text-yellow-500">
            {sessionQuestions.length}
          </p>
          <p className="text-lg text-muted-foreground">
            {sessionQuestions.length === 1
              ? "întrebare te așteaptă în lista de revizuire."
              : "întrebări te așteaptă în lista de revizuire."}
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={handleStartSession} className="w-full text-lg py-6">
            Începe Sesiunea de Revizuire
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export const Route = createFileRoute("/relearn/")({
  // Presupunând calea /relearn/
  component: RelearnPage,
});
