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
import { ScrollArea } from "~/components/ui/8bit/scroll-area";
import "~/components/ui/8bit/styles/retro.css";

// --- IMPORTURI NOI ---
import { useCoins } from "~/hooks/use-coins";
import { toast } from "~/components/ui/8bit/toast";
import PixelarticonsCoin from "~icons/pixelarticons/coin";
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
const PlayerCard = ({ player, rank }: { player: Player; rank?: number }) => {
  const getHealthColor = (health: number) => {
    if (health >= 75) return "text-primary";
    if (health >= 50) return "text-accent";
    if (health >= 25) return "text-accent-foreground";
    return "text-destructive";
  };

  return (
    <div
      className={`p-3 border-[3px] rounded-lg transition-all ${
        player.isEliminated
          ? "border-destructive bg-destructive/10 opacity-60"
          : player.isYou
          ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
          : "border-foreground/30 bg-background/50"
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          {rank && (
            <span className="text-xs font-bold text-muted-foreground w-6">
              #{rank}
            </span>
          )}
          <span
            className={`font-bold text-sm ${
              player.isYou ? "text-primary" : ""
            }`}
          >
            {player.name}
          </span>
        </div>
        {player.isYou && (
          <span className="text-xs font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded">
            YOU
          </span>
        )}
        {player.isEliminated && (
          <span className="text-xs font-bold text-destructive">💀 OUT</span>
        )}
      </div>
      <Progress
        value={player.health}
        className={`mt-2 h-2 ${player.isEliminated ? "opacity-50" : ""}`}
      />
      <p
        className={`text-xs font-semibold mt-1 ${getHealthColor(
          player.health
        )}`}
      >
        {player.health} HP
      </p>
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
        toast("🏆 Victory Royale! Ai câștigat 50 de monede!");
      } else {
        addCoins(5);
        toast("Ai fost eliminat! Ai primit 5 monede de consolare!");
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
          <Card className="border-[3px]">
            <CardHeader className="text-center pb-6 border-b-[3px] border-border">
              <CardTitle className="text-4xl mb-3 retro">
                ⚔️ Battle Royale Quiz ⚔️
              </CardTitle>
              <CardDescription className="text-base">
                Choose your lesson. 10 players enter, only 1 survives! 🏆
              </CardDescription>
              <div className="flex justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">👥</span>
                  <span className="text-muted-foreground">10 Players</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">❓</span>
                  <span className="text-muted-foreground">10 Questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <PixelarticonsCoin className="size-5 text-yellow-300" />
                  <span className="text-muted-foreground">50 Coins</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {lessons.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <Progress value={undefined} className="w-48 mb-4" />
                  <p className="text-center text-muted-foreground">
                    Loading lessons...
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold mb-4 text-center">
                    Select a lesson to begin:
                  </p>
                  <ScrollArea className="h-[400px] w-full pr-4 overflow-x-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-fr pb-8">
                      {lessons.map((lesson, index) => (
                        <Card
                          key={index}
                          className={`cursor-pointer transition-all duration-200 border-[3px] h-32 ${
                            selectedLessonIndex === index
                              ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                              : "border-border hover:border-primary/50 hover:bg-primary/5"
                          }`}
                          onClick={() => setSelectedLessonIndex(index)}
                        >
                          <CardHeader className="p-4 h-full">
                            <div className="flex items-center gap-3 h-full">
                              <div
                                className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm border-2 ${
                                  selectedLessonIndex === index
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "bg-muted text-muted-foreground border-border"
                                }`}
                              >
                                {index + 1}
                              </div>
                              <CardTitle className="text-sm leading-tight flex-1 line-clamp-2">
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
                </div>
              )}
            </CardContent>
            <CardFooter className="flex flex-col gap-3 pt-6 border-t-[3px] border-border">
              {selectedLessonIndex !== null && (
                <div className="w-full text-center p-3 bg-primary/10 border-2 border-primary/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">
                    Selected:{" "}
                  </span>
                  <span className="font-bold text-primary">
                    {lessons[selectedLessonIndex]?.title}
                  </span>
                </div>
              )}
              <Button
                onClick={handleStartBattle}
                className="w-full text-lg py-6 font-bold"
                disabled={selectedLessonIndex === null}
              >
                {selectedLessonIndex === null
                  ? "🎯 Select a Lesson First"
                  : "⚔️ Start Battle Royale"}
              </Button>
            </CardFooter>
          </Card>
        );

      case "loadingQuiz":
        return (
          <Card className="border-[3px]">
            <CardContent className="text-center p-12">
              <div className="text-6xl mb-6">⚔️</div>
              <p className="text-2xl font-bold mb-4 retro">
                Preparing Battle Arena...
              </p>
              <Progress value={undefined} className="mt-6 h-2" />
              <p className="text-sm text-muted-foreground mt-4">
                Generating questions and summoning opponents...
              </p>
            </CardContent>
          </Card>
        );

      case "playing":
        if (!quiz[currentQuestionIndex]) return null;
        const activePlayers = players.filter((p) => !p.isEliminated);
        const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-6 gap-4">
            {/* Left Sidebar - Players */}
            <div className="lg:col-span-1">
              <Card className="border-[3px] border-primary">
                <CardHeader className="pb-4 bg-primary/10 border-b-[3px] border-border">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg retro">🏆 Players</CardTitle>
                    <div className="text-sm font-bold px-3 py-1 bg-primary text-primary-foreground rounded-lg">
                      {activePlayers.length}/{NUM_PLAYERS}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <ScrollArea className="h-[600px] w-full pr-2">
                    <div className="space-y-2">
                      {players.map((player) => (
                        <PlayerCard key={player.id} player={player} />
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Right Side - Question & Battle Log */}
            <div className="lg:col-span-2 space-y-4">
              {/* Question */}
              <Card className="border-[3px] border-accent">
                <CardHeader className="bg-accent/10 border-b-[3px] border-border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-accent">
                      ❓ Question {currentQuestionIndex + 1} / {quiz.length}
                    </span>
                    <span className="text-sm font-bold text-muted-foreground">
                      {Math.round(progress)}% Complete
                    </span>
                  </div>
                  <Progress value={progress} className="h-2 mb-4" />
                  <CardTitle className="text-xl text-center leading-tight">
                    {quiz[currentQuestionIndex].question}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quiz[currentQuestionIndex].possibleAnswers.map(
                      (answer) => (
                        <Button
                          key={answer.id}
                          onClick={() => handleAnswer(answer.id)}
                          className="w-full h-auto min-h-16 whitespace-normal text-left justify-start p-4 text-base"
                        >
                          <span className="font-bold mr-2">•</span>
                          {answer.text}
                        </Button>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Battle Log */}
              <Card className="border-[3px] border-destructive">
                <CardHeader className="pb-3 bg-destructive/10 border-b-[3px] border-border">
                  <CardTitle className="text-base retro flex items-center gap-2">
                    📜 Battle Log
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <ScrollArea className="h-[250px] w-full pr-2">
                    <div className="flex flex-col-reverse space-y-reverse space-y-2">
                      {battleLog.map((log, index) => (
                        <div
                          key={index}
                          className="p-2 bg-background/50 border-l-[3px] border-foreground/20 rounded text-sm"
                        >
                          {log}
                        </div>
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
        const sortedPlayers = [...players].sort((a, b) => {
          if (a.isEliminated !== b.isEliminated) {
            return a.isEliminated ? 1 : -1;
          }
          return b.health - a.health;
        });

        return (
          <Card className="border-[3px]">
            <CardHeader className="text-center pb-6 border-b-[3px] border-border">
              <CardTitle className="text-4xl mb-4 retro">
                ⚔️ Battle Complete! ⚔️
              </CardTitle>
              {winner && winner.isYou && (
                <div className="bg-linear-to-r from-accent/20 via-accent/30 to-accent/20 border-[3px] border-accent rounded-lg p-6 animate-pulse">
                  <div className="text-6xl mb-3">🏆</div>
                  <div className="text-3xl font-bold text-accent mb-2 retro">
                    VICTORY ROYALE!
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xl">
                    <PixelarticonsCoin className="size-6 text-yellow-300" />
                    <span className="font-bold">+50 Coins!</span>
                  </div>
                </div>
              )}
              {winner && !winner.isYou && (
                <div className="bg-destructive/10 border-[3px] border-destructive rounded-lg p-6">
                  <div className="text-5xl mb-3">💀</div>
                  <div className="text-2xl font-bold text-destructive mb-2 retro">
                    You Were Eliminated!
                  </div>
                  <div className="text-lg text-muted-foreground mb-3">
                    Winner:{" "}
                    <span className="font-bold text-destructive">
                      {winner.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <PixelarticonsCoin className="size-5 text-yellow-300" />
                    <span className="text-sm">+5 Coins</span>
                  </div>
                </div>
              )}
              {!winner && (
                <div className="bg-muted/50 border-[3px] border-border rounded-lg p-6">
                  <div className="text-5xl mb-3">⚖️</div>
                  <div className="text-2xl font-bold mb-2 retro">
                    Everyone Eliminated!
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <PixelarticonsCoin className="size-5 text-yellow-300" />
                    <span className="text-sm">+5 Coins</span>
                  </div>
                </div>
              )}
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-lg font-bold retro">Final Standings:</p>
                <span className="text-sm text-muted-foreground">
                  Sorted by survival
                </span>
              </div>
              <ScrollArea className="h-[400px] w-full pr-2">
                <div className="space-y-2">
                  {sortedPlayers.map((player, index) => (
                    <PlayerCard
                      key={player.id}
                      player={player}
                      rank={index + 1}
                    />
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter className="border-t-[3px] border-border pt-6">
              <Button
                onClick={resetGame}
                className="w-full text-lg py-6 font-bold"
              >
                🔄 Play Again
              </Button>
            </CardFooter>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">{renderGameContent()}</div>
  );
}
