'use client';
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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
import { Textarea } from "~/components/ui/8bit/textarea";
import "~/components/ui/8bit/styles/retro.css";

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

  // --- Starea Jocului (Neschimbată) ---
  const [lessonText, setLessonText] = useState("");
  const [gameStatus, setGameStatus] = useState<GameStatus>("idle");
  const [quiz, setQuiz] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // --- Starea Luptei (Neschimbată) ---
  const [playerHealth, setPlayerHealth] = useState(100);
  const [botHealth, setBotHealth] = useState(100);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [winner, setWinner] = useState<"Player" | "Bot" | "Draw" | null>(null);

  const DAMAGE_AMOUNT = 34;

  // --- Handlerele de Logică (Neschimbate) ---
  const handleStartBattle = () => {
    if (!lessonText.trim()) {
      alert("Te rog adaugă textul lecției în placeholder.");
      return;
    }
    setGameStatus("loadingQuiz");
    setBattleLog([]);
    quizMutation.mutate(
      { lessonTexts: [lessonText], numberOfQuestions: 5, difficulty: 6 },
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
    if (
      nextQuestionIndex >= quiz.length ||
      newPlayerHealth <= 0 ||
      newBotHealth <= 0
    ) {
      setGameStatus("gameOver");
      setWinner(
        newPlayerHealth > newBotHealth
          ? "Player"
          : newBotHealth > newPlayerHealth
          ? "Bot"
          : "Draw"
      );
    } else {
      setCurrentQuestionIndex(nextQuestionIndex);
    }
  };

  const resetGame = () => {
    setGameStatus("idle");
    setLessonText("");
  };

  // --- Funcție ajutătoare pentru randarea stării ---
  // Aceasta înlocuiește logica AnimatePresence
  const renderGameContent = () => {
    switch (gameStatus) {
      case "idle":
        return (
          <Card>
            <CardHeader>
              <CardTitle>Pregătește Bătălia</CardTitle>
              <CardDescription>
                Adaugă textul lecției pe baza căruia vrei să fii testat.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={lessonText}
                onChange={(e) => setLessonText(e.target.value)}
                placeholder="Introduceți textul lecției aici..."
                rows={8}
              />
            </CardContent>
            <CardFooter>
              <Button onClick={handleStartBattle} className="w-full">
                Start Battle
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
                Te rog așteaptă...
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
                  <AlertTitle>🎉 Ai Câștigat! 🎉</AlertTitle>
                </Alert>
              )}
              {winner === "Bot" && (
                <Alert variant="destructive" className="text-center">
                  <AlertTitle>🤖 Bot-ul a Câștigat... 🤖</AlertTitle>
                </Alert>
              )}
               {winner === "Draw" && (
                 <Alert variant="default" className="text-center">
                   <AlertTitle>⚖️ Egalitate! ⚖️</AlertTitle>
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
                   <p key={index} className="pb-2 mb-2 border-b border-border text-sm">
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
