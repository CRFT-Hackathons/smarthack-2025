"use client";
import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useGenerateQuiz } from "~/routes/api/helper/gemini";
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
import { Alert, AlertTitle } from "~/components/ui/8bit/alert";
import { ScrollArea } from "~/components/ui/8bit/scroll-area";
import "~/components/ui/8bit/styles/retro.css";

// --- IMPORTURI NOI ---
import { useCoins } from "~/hooks/use-coins";
import { toast } from "~/components/ui/8bit/toast";
import PixelarticonsCoin from "~icons/pixelarticons/coin";
import React from "react";
import { useStats } from "~/hooks/use-stats";

interface Lesson {
  title: string;
  text: string;
  image: string | null;
}

export const Route = createFileRoute("/quick-battle/")({
  component: BattleQuizPage,
});
// --- Tipuri de Date (Neschimbate) ---
interface Answer {
  id: number;
  text: string;
}

interface Question {
  question: string;
  possibleAnswers: Answer[];
  correctAnswer: number;
}

type GameStatus = "idle" | "loadingQuiz" | "playing" | "gameOver";

// --- Componenta Refăcută: HealthBar ---
const HealthBar = ({ label, health }: { label: string; health: number }) => {
  return (
    <div className="w-[48%]">
      <label className="text-lg font-bold">{label}</label>
      <Progress value={health} className="mt-2" />
      <p className="text-sm font-semibold mt-1">{health} HP</p>
    </div>
  );
};

// --- Componenta Principală a Paginii ---

function BattleQuizPage() {
  const quizMutation = useGenerateQuiz();
  const { addCoins } = useCoins();

  // --- 2. INIȚIALIZĂM useStats ---
  const { incrementBattlesHad, addMistakenQuestion } = useStats();

  // --- Starea Jocului ---
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number | null>(
    null
  );
  const [gameStatus, setGameStatus] = useState<GameStatus>("idle");
  const [quiz, setQuiz] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // --- Încărcare lecții ---
  useEffect(() => {
    fetch("/lessons.json")
      .then((response) => response.json())
      .then((data) => setLessons(data))
      .catch((error) => console.error("Error loading lessons:", error));
  }, []);

  // --- Starea Luptei (Neschimbată) ---
  const [playerHealth, setPlayerHealth] = useState(100);
  const [botHealth, setBotHealth] = useState(100);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [winner, setWinner] = useState<"Player" | "Bot" | "Draw" | null>(null);

  const DAMAGE_AMOUNT = 34;

  // --- Handlerele de Logică ---
  const handleStartBattle = () => {
    if (selectedLessonIndex === null) {
      alert("Te rog selectează o lecție.");
      return;
    }
    const selectedLesson = lessons[selectedLessonIndex];
    if (!selectedLesson) {
      alert("Lecția selectată nu este validă.");
      return;
    }
    setGameStatus("loadingQuiz");
    setBattleLog([]);

    // --- 3. ÎNREGISTRĂM BĂTĂLIA ---
    incrementBattlesHad();

    quizMutation.mutate(
      {
        lessonTexts: [selectedLesson.text],
        numberOfQuestions: 5,
        difficulty: 6,
      },
      {
        onSuccess: (data) => {
          if (data.success && data.quiz && data.quiz.length > 0) {
            setQuiz(data.quiz as Question[]);
            setCurrentQuestionIndex(0);
            setPlayerHealth(100);
            setBotHealth(100);
            setWinner(null);
            setGameStatus("playing");
            setBattleLog(["Bătălia a început!"]);
          } else {
            alert("Eroare: Nu s-a putut genera quiz-ul.");
            setGameStatus("idle");
          }
        },
        onError: (error) => {
          alert(`Eroare de rețea: ${error.message}`);
          setGameStatus("idle");
        },
      }
    );
  };

  const handleAnswer = (selectedAnswerId: number) => {
    const question = quiz[currentQuestionIndex];
    if (!question) return;

    const isPlayerCorrect = selectedAnswerId === question.correctAnswer;

    // --- 4. ÎNREGISTRĂM ÎNTREBAREA GREȘITĂ ---
    if (!isPlayerCorrect) {
      addMistakenQuestion(question);
    }

    const playerAnswerText =
      question.possibleAnswers.find((ans) => ans.id === selectedAnswerId)
        ?.text || "Răspuns invalid";

    const botAnswerObject =
      question.possibleAnswers[
        Math.floor(Math.random() * question.possibleAnswers.length)
      ];
    if (!botAnswerObject) return;

    const isBotCorrect = botAnswerObject.id === question.correctAnswer;

    let newPlayerHealth = playerHealth;
    let newBotHealth = botHealth;
    let logMessage = `[Runda ${
      currentQuestionIndex + 1
    }] Tu ai ales "${playerAnswerText}". Bot-ul a ales "${
      botAnswerObject.text
    }".`;

    if (isPlayerCorrect && !isBotCorrect) {
      newBotHealth = Math.max(0, botHealth - DAMAGE_AMOUNT);
      logMessage += " Ai lovit! Bot-ul primește damage.";
    } else if (!isPlayerCorrect && isBotCorrect) {
      newPlayerHealth = Math.max(0, playerHealth - DAMAGE_AMOUNT);
      logMessage += " Ai fost lovit! Primești damage.";
    } else {
      logMessage += isPlayerCorrect
        ? " Amândoi corect. Fără damage."
        : " Amândoi greșit. Fără damage.";
    }

    setPlayerHealth(newPlayerHealth);
    setBotHealth(newBotHealth);
    setBattleLog((prevLog) => [logMessage, ...prevLog]);

    const nextQuestionIndex = currentQuestionIndex + 1;
    const gameEndsEarly =
      (newPlayerHealth <= 0 || newBotHealth <= 0) &&
      nextQuestionIndex < quiz.length;

    if (
      nextQuestionIndex >= quiz.length ||
      newPlayerHealth <= 0 ||
      newBotHealth <= 0
    ) {
      if (gameEndsEarly) {
        const earlyEndMessage =
          newPlayerHealth <= 0
            ? `💀 Joc terminat! Ai fost învins după ${
                currentQuestionIndex + 1
              } întrebări!`
            : `🎉 Joc terminat! Ai învins bot-ul după ${
                currentQuestionIndex + 1
              } întrebări!`;
        setBattleLog((prevLog) => [earlyEndMessage, ...prevLog]);
      }

      setGameStatus("gameOver");
      const finalWinner =
        newPlayerHealth > newBotHealth
          ? "Player"
          : newBotHealth > newPlayerHealth
          ? "Bot"
          : "Draw";
      setWinner(finalWinner);

      // --- LOGICA DE RECOMPENSĂ (Neschimbată) ---
      if (finalWinner === "Player") {
        addCoins(25);
        toast("🎉 Ai câștigat 25 de monede!", {
          icon: <PixelarticonsCoin className="text-yellow-400" />,
        });
      } else {
        // Acoperă "Bot" și "Draw"
        addCoins(5);
        toast("Ai primit 5 monede de consolare!", {
          icon: <PixelarticonsCoin className="text-yellow-400" />,
        });
      }
      // --- SFÂRȘIT LOGICA DE RECOMPENSĂ ---
    } else {
      setCurrentQuestionIndex(nextQuestionIndex);
    }
  };

  const resetGame = () => {
    setGameStatus("idle");
    setSelectedLessonIndex(null);
  };

  // --- Funcție ajutătoare pentru randarea stării ---
  // (Neschimbată)
  const renderGameContent = () => {
    switch (gameStatus) {
      case "idle":
        return (
          <Card>
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-3xl mb-2">
                ⚔️ Pregătește Bătălia ⚔️
              </CardTitle>
              <CardDescription className="text-base">
                Selectează o lecție și luptă 1v1 împotriva bot-ului! 🎯
              </CardDescription>
            </CardHeader>
            <CardContent>
              {lessons.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <Progress value={undefined} className="w-48 mb-4" />
                  <p className="text-center text-muted-foreground">
                    Se încarcă lecțiile...
                  </p>
                </div>
              ) : (
                <ScrollArea className="h-[450px] w-full pr-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-fr">
                    {lessons.map((lesson, index) => (
                      <Card
                        key={index}
                        className={`cursor-pointer transition-all duration-200 h-full ${
                          selectedLessonIndex === index
                            ? "border-[3px] border-primary bg-primary/20 shadow-lg shadow-primary/20"
                            : "border-[3px] border-border hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedLessonIndex(index)}
                      >
                        <CardHeader className="p-5 h-full">
                          <div className="flex items-start gap-4 h-full">
                            <div
                              className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                                selectedLessonIndex === index
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {index + 1}
                            </div>
                            <CardTitle className="text-sm leading-tight flex-1 pt-1">
                              {lesson.title}
                            </CardTitle>
                            {selectedLessonIndex === index && (
                              <div className="text-primary text-xl shrink-0">
                                ✓
                              </div>
                            )}
                          </div>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
            <CardFooter className="flex flex-col gap-2 pt-6">
              {selectedLessonIndex !== null && (
                <div className="w-full text-center text-sm text-muted-foreground mb-2">
                  ✨ Ai selectat:{" "}
                  <span className="font-semibold text-foreground">
                    {lessons[selectedLessonIndex]?.title}
                  </span>
                </div>
              )}
              <Button
                onClick={handleStartBattle}
                className="w-full text-lg py-6"
                disabled={selectedLessonIndex === null}
              >
                {selectedLessonIndex === null
                  ? "🎯 Selectează o lecție"
                  : "⚔️ Start Battle"}
              </Button>
            </CardFooter>
          </Card>
        );

      case "loadingQuiz":
        return (
          <Card>
            <CardContent className="text-center p-8">
              <p className="text-lg font-semibold">
                Se generează întrebările...
              </p>
              <Progress value={undefined} className="mt-4" />
              <p className="text-sm text-muted-foreground mt-2">
                Te rog așteptă...
              </p>
            </CardContent>
          </Card>
        );

      case "playing":
        if (!quiz[currentQuestionIndex]) return null; // Verificare de siguranță
        return (
          <Card>
            <CardHeader>
              <div className="flex justify-between mb-4">
                <HealthBar label="Player" health={playerHealth} />
                <HealthBar label="Bot" health={botHealth} />
              </div>
              <CardTitle>
                Întrebarea {currentQuestionIndex + 1} / {quiz.length}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-bold mb-6">
                {quiz[currentQuestionIndex].question}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quiz[currentQuestionIndex].possibleAnswers.map((answer) => (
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

      case "gameOver":
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl text-center">
                Joc Terminat!
              </CardTitle>
            </CardHeader>
            <CardContent>
              {winner === "Player" && (
                <Alert variant="default" className="text-center">
                  <AlertTitle>
                    🎉 Ai Câștigat! Ai primit 25 de monede! 🎉
                  </AlertTitle>
                </Alert>
              )}
              {winner === "Bot" && (
                <Alert variant="destructive" className="text-center">
                  <AlertTitle>
                    🤖 Bot-ul a Câștigat... Ai primit 5 monede. 🤖
                  </AlertTitle>
                </Alert>
              )}
              {winner === "Draw" && (
                <Alert variant="default" className="text-center">
                  <AlertTitle>⚖️ Egalitate! Ai primit 5 monede. ⚖️</AlertTitle>
                </Alert>
              )}

              <p className="text-center font-semibold my-4">Scor Final:</p>
              <div className="flex justify-between">
                <HealthBar label="Player" health={playerHealth} />
                <HealthBar label="Bot" health={botHealth} />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={resetGame} className="w-full">
                Joacă Din Nou
              </Button>
            </CardFooter>
          </Card>
        );

      default:
        return null;
    }
  };

  // --- Interfața de Randare ---
  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        ⚔️ 1v1 Quiz Battle ⚔️
      </h1>

      {/* Randarea stării curente a jocului */}
      {renderGameContent()}

      {/* --- Jurnalul Bătăliei --- */}
      {gameStatus !== "idle" && (
        <div className="mt-6">
          <Card className="gap-1!">
            <CardHeader className="pb-4">
              <CardTitle>Jurnalul Bătăliei</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <ScrollArea className="h-40 w-full">
                <div className="flex flex-col-reverse">
                  {battleLog.map((log, index) => (
                    <p
                      key={index}
                      className="pb-2 mb-2 border-b border-border text-sm"
                    >
                      {log}
                    </p>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
