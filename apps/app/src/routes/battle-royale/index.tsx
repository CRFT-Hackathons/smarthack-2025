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
import { useStats } from "~/hooks/use-stats"; // <-- 1. IMPORTĂM useStats

interface Lesson {
  title: string;
  text: string;
  image: string | null;
}

export const Route = createFileRoute("/battle-royale/")({
  component: BattleRoyalePage,
});

// --- Tipuri de Date ---
interface Answer {
  id: number;
  text: string;
}

interface Question {
  question: string;
  possibleAnswers: Answer[];
  correctAnswer: number;
}

interface Player {
  id: number;
  name: string;
  health: number;
  isEliminated: boolean;
  isYou: boolean;
}

type GameStatus = "idle" | "loadingQuiz" | "playing" | "gameOver";

// --- Componenta HealthBar pentru Battle Royale ---
const PlayerCard = ({ player }: { player: Player }) => {
  return (
    <div
      className={`p-4 border-2 rounded ${
        player.isEliminated
          ? "border-destructive bg-destructive/10"
          : player.isYou
          ? "border-primary bg-primary/10"
          : "border-foreground"
      }`}
    >
      <div className="flex justify-between items-center mb-2">
        <span className={`font-bold ${player.isYou ? "text-primary" : ""}`}>
          {player.name} {player.isYou && "(YOU)"}
        </span>
        {player.isEliminated && (
          <span className="text-xs text-destructive font-bold">
            ❌ ELIMINATED
          </span>
        )}
      </div>
      <Progress value={player.health} className="mt-2" />
      <p className="text-xs font-semibold mt-1">{player.health} HP</p>
    </div>
  );
};

// --- Componenta Principală ---
function BattleRoyalePage() {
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

  // --- Starea Battle Royale ---
  const [players, setPlayers] = useState<Player[]>([]);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [winner, setWinner] = useState<Player | null>(null);

  const DAMAGE_AMOUNT = 25;
  const NUM_PLAYERS = 10;

  // --- Handlers ---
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
        numberOfQuestions: 10,
        difficulty: 6,
      },
      {
        onSuccess: (data) => {
          if (data.success && data.quiz && data.quiz.length > 0) {
            setQuiz(data.quiz as Question[]);
            setCurrentQuestionIndex(0);

            // Inițializează jucătorii
            const initialPlayers: Player[] = [
              {
                id: 1,
                name: "You",
                health: 100,
                isEliminated: false,
                isYou: true,
              },
              {
                id: 2,
                name: "Bot Alpha",
                health: 100,
                isEliminated: false,
                isYou: false,
              },
              {
                id: 3,
                name: "Bot Beta",
                health: 100,
                isEliminated: false,
                isYou: false,
              },
              {
                id: 4,
                name: "Bot Gamma",
                health: 100,
                isEliminated: false,
                isYou: false,
              },
              {
                id: 5,
                name: "Bot Delta",
                health: 100,
                isEliminated: false,
                isYou: false,
              },
              {
                id: 6,
                name: "Bot Epsilon",
                health: 100,
                isEliminated: false,
                isYou: false,
              },
              {
                id: 7,
                name: "Bot Zeta",
                health: 100,
                isEliminated: false,
                isYou: false,
              },
              {
                id: 8,
                name: "Bot Eta",
                health: 100,
                isEliminated: false,
                isYou: false,
              },
              {
                id: 9,
                name: "Bot Theta",
                health: 100,
                isEliminated: false,
                isYou: false,
              },
              {
                id: 10,
                name: "Bot Iota",
                health: 100,
                isEliminated: false,
                isYou: false,
              },
            ];
            setPlayers(initialPlayers);
            setWinner(null);
            setGameStatus("playing");
            setBattleLog([
              "🎮 Battle Royale a început! Ultimul supraviețuitor câștigă!",
            ]);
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

    // Simulează răspunsurile bot-urilor (random)
    const updatedPlayers = players.map((player) => {
      if (player.isEliminated) return player;

      let isCorrect = false;
      let answerText = "";

      if (player.isYou) {
        isCorrect = isPlayerCorrect;
        answerText = playerAnswerText;
      } else {
        // Bot răspunde random
        const botAnswer =
          question.possibleAnswers[
            Math.floor(Math.random() * question.possibleAnswers.length)
          ];
        if (!botAnswer) return player;
        isCorrect = botAnswer.id === question.correctAnswer;
        answerText = botAnswer.text;
      }

      // Cei care greșesc primesc damage
      if (!isCorrect) {
        const newHealth = Math.max(0, player.health - DAMAGE_AMOUNT);
        const isEliminated = newHealth <= 0;

        if (isEliminated && !player.isEliminated) {
          setBattleLog((prev) => [
            `💀 ${player.name} a fost eliminat! (răspuns greșit: "${answerText}")`,
            ...prev,
          ]);
        } else if (!isEliminated) {
          setBattleLog((prev) => [
            `⚔️ ${player.name} a greșit răspunsul și primește ${DAMAGE_AMOUNT} damage! (${newHealth} HP rămas)`,
            ...prev,
          ]);
        }

        return { ...player, health: newHealth, isEliminated };
      } else {
        setBattleLog((prev) => [
          `✅ ${player.name} a răspuns corect!`,
          ...prev,
        ]);
      }

      return player;
    });

    setPlayers(updatedPlayers);

    // Verifică dacă mai sunt jucători în viață
    const activePlayers = updatedPlayers.filter((p) => !p.isEliminated);
    const playerStatus = updatedPlayers.find((p) => p.isYou);
    const isPlayerEliminated = playerStatus?.isEliminated || false;
    const nextQuestionIndex = currentQuestionIndex + 1;

    // Termină jocul dacă:
    // 1. Jucătorul a fost eliminat
    // 2. Mai este un singur supraviețuitor
    // 3. S-au terminat întrebările
    if (
      isPlayerEliminated ||
      activePlayers.length <= 1 ||
      nextQuestionIndex >= quiz.length
    ) {
      if (isPlayerEliminated && activePlayers.length > 1) {
        setBattleLog((prev) => [
          `🎮 Joc terminat! Ai fost eliminat cu ${activePlayers.length} jucători încă în viață!`,
          ...prev,
        ]);
      }
      setGameStatus("gameOver");

      let finalWinner: Player | null = null;
      if (activePlayers.length === 1 && activePlayers[0]) {
        finalWinner = activePlayers[0];
      } else if (activePlayers.length === 0) {
        finalWinner = null; // Nimeni nu a supraviețuit
      } else {
        // Mai mulți supraviețuitori (dar jucătorul e eliminat sau s-au terminat întrebările)
        // Găsește câștigătorul pe baza celui mai mare HP
        finalWinner = activePlayers.reduce((prev, current) =>
          prev.health > current.health ? prev : current
        );
      }
      setWinner(finalWinner);

      // --- LOGICA DE RECOMPENSĂ ---
      const isWinner = finalWinner?.isYou || false;
      if (isWinner) {
        addCoins(50);
        toast("🏆 Victory Royale! Ai câștigat 50 de monede!", {
          icon: <PixelarticonsCoin className="text-yellow-400" />,
        });
      } else {
        addCoins(5);
        toast("Ai fost eliminat! Ai primit 5 monede de consolare!", {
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

  // --- Randare ---
  const renderGameContent = () => {
    switch (gameStatus) {
      case "idle":
        return (
          <Card>
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-3xl mb-2">
                🎮 Battle Royale Quiz 🎮
              </CardTitle>
              <CardDescription className="text-base">
                Selectează o lecție. 10 jucători intră, doar 1 supraviețuiește!
                🏆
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
                  : "🎮 Start Battle Royale"}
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
        if (!quiz[currentQuestionIndex]) return null;
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8 gap-2">
            {/* Left Sidebar - Players */}
            <div className="lg:col-span-1">
              <Card className="gap-0!">
                <CardHeader className="pb-4">
                  <CardTitle className="text-center text-lg">
                    Jucători: {players.filter((p) => !p.isEliminated).length}/
                    {NUM_PLAYERS}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <ScrollArea className="h-[600px] w-full pr-4">
                    <div className="space-y-3">
                      {players.map((player) => (
                        <PlayerCard key={player.id} player={player} />
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Right Side - Question & Battle Log */}
            <div className="lg:col-span-2 space-y-6">
              {/* Question */}
              <Card>
                <CardHeader>
                  <div className="text-center mb-4">
                    <span className="text-sm font-semibold text-muted-foreground">
                      Întrebarea {currentQuestionIndex + 1} / {quiz.length}
                    </span>
                  </div>
                  <CardTitle className="text-center text-xl">
                    {quiz[currentQuestionIndex].question}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quiz[currentQuestionIndex].possibleAnswers.map(
                      (answer) => (
                        <Button
                          key={answer.id}
                          onClick={() => handleAnswer(answer.id)}
                          className="w-full h-auto min-h-16 whitespace-normal justify-start text-left"
                        >
                          {answer.text}
                        </Button>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Battle Log */}
              <Card className="gap-1!">
                <CardHeader className="pb-4">
                  <CardTitle className="text-sm">Jurnalul Bătăliei</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <ScrollArea className="h-[250px] w-full">
                    <div className="flex flex-col-reverse">
                      {battleLog.map((log, index) => (
                        <p
                          key={index}
                          className="pb-2 mb-2 border-b border-border text-xs"
                        >
                          {log}
                        </p>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      // --- MODIFICAT: TEXTUL PENTRU RECOMPENSE ---
      case "gameOver":
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl text-center">
                Battle Royale Terminat!
              </CardTitle>
            </CardHeader>
            <CardContent>
              {winner && winner.isYou && (
                <Alert variant="default" className="text-center mb-6">
                  <AlertTitle>
                    🏆 VICTORY ROYALE! Ai primit 50 de monede! 🏆
                  </AlertTitle>
                </Alert>
              )}
              {winner && !winner.isYou && (
                <Alert variant="destructive" className="text-center mb-6">
                  <AlertTitle>
                    💀 {winner.name} a câștigat! Ai primit 5 monede. 💀
                  </AlertTitle>
                </Alert>
              )}
              {!winner && (
                <Alert variant="default" className="text-center mb-6">
                  <AlertTitle>
                    ⚖️ Toți eliminați! Ai primit 5 monede. ⚖️
                  </AlertTitle>
                </Alert>
              )}

              <p className="text-center font-semibold mb-4">Clasament Final:</p>
              <ScrollArea className="h-[400px] w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-4">
                  {players
                    .sort((a, b) => b.health - a.health)
                    .map((player) => (
                      <PlayerCard key={player.id} player={player} />
                    ))}
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter>
              <Button onClick={resetGame} className="w-full">
                🔄 Joacă Din Nou
              </Button>
            </CardFooter>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold text-center mb-8 retro">
        ⚔️ Battle Royale Quiz ⚔️
      </h1>

      {renderGameContent()}
    </div>
  );
}
