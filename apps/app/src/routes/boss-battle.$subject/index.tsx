// app/routes/boss-battle.$subject.tsx
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import React, { useState, useEffect, useMemo, useCallback } from "react";

// --- Importă componentele 8bit ---
import { Button } from "../../components/ui/8bit/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/8bit/card";
import { Progress } from "../../components/ui/8bit/progress";
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "../../components/ui/8bit/alert";

// --- IMPORTURI PENTRU MONEDE ---
import { useCoins } from "../../hooks/use-coins"; // Asigură-te că această cale este corectă
import { toast } from "../../components/ui/8bit/toast";

// --- Hardcoded Quiz Data ---
const hardcodedQuiz = {
  success: true,
  quiz: [
    {
      question:
        "Câte simboluri, numite cifre arabe, stau la baza scrierii numerelor naturale în sistemul zecimal?",
      possibleAnswers: [
        { id: 1, text: "Nouă" },
        { id: 2, text: "Zece" },
        { id: 3, text: "O sută" },
        { id: 4, text: "Douăzeci" },
      ],
      correctAnswer: 2,
    },
    {
      question:
        "Ce face ca scrierea numerelor în baza zece să fie considerată o scriere pozițională?",
      possibleAnswers: [
        {
          id: 1,
          text: "Faptul că zece unități de un anumit ordin formează o unitate de ordin imediat superior.",
        },
        {
          id: 2,
          text: "Poziția ocupată de fiecare cifră este crucială, reprezentând un anumit ordin.",
        },
        {
          id: 3,
          text: "Gruparea cifrelor în clase de câte trei de la dreapta la stânga.",
        },
      ],
      correctAnswer: 2,
    },
    {
      question:
        "Conform textului, cum se grupează cifrele unui număr natural pentru a fi citit și care este ordinea corectă a claselor de la dreapta la stânga?",
      possibleAnswers: [
        {
          id: 1,
          text: "Cifrele se grupează câte două de la stânga la dreapta; Ordinea claselor este: unități, zeci, sute.",
        },
        {
          id: 2,
          text: "Cifrele se grupează câte trei de la dreapta spre stânga; Ordinea claselor este: unități, mii, milioane, miliarde.",
        },
        {
          id: 3,
          text: "Cifrele se grupează câte trei de la stânga la dreapta; Ordinea claselor este: sute, zeci, unități.",
        },
        {
          id: 4,
          text: "Cifrele se grupează câte patru de la dreapta spre stânga; Ordinea claselor este: unități, mii.",
        },
      ],
      correctAnswer: 2,
    },
    {
      question:
        "Care este descompunerea zecimală corectă pentru un număr natural de forma `mnp`, unde `m`, `n` și `p` sunt cifre?",
      possibleAnswers: [
        { id: 1, text: "`m + n + p`" },
        { id: 2, text: "`100 · m + 10 · n + p`" },
        { id: 3, text: "`10 · m + 100 · n + p`" },
        { id: 4, text: "`m · n · p`" },
      ],
      correctAnswer: 2,
    },
    {
      question:
        "În numărul natural **23 472 508 216**, ce ordin reprezintă cifra '4'?",
      possibleAnswers: [
        { id: 1, text: "Ordinul zecilor de miliarde" },
        { id: 2, text: "Ordinul unităților de milioane" },
        { id: 3, text: "Ordinul sutelor de milioane" },
        { id: 4, text: "Ordinul sutelor" },
      ],
      correctAnswer: 3,
    },
  ],
};

interface QuizQuestion {
  question: string;
  possibleAnswers: { id: number; text: string }[];
  correctAnswer: number;
}

const BOSS_MAX_HP = hardcodedQuiz.quiz.length;
const PLAYER_MAX_HP = 3;

function BossBattlePage() {
  const { subject } = Route.useParams();
  const navigate = useNavigate();

  // --- HOOK PENTRU MONEDE ---
  const { addCoins } = useCoins();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [playerHP, setPlayerHP] = useState(PLAYER_MAX_HP);
  const [bossHP, setBossHP] = useState(BOSS_MAX_HP);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(
    null
  );
  const [gameOver, setGameOver] = useState<"win" | "lose" | null>(null);

  const quiz = useMemo(() => hardcodedQuiz.quiz, []);
  const currentQuestion = quiz[currentQuestionIndex];

  const playerIsHit = feedback === "incorrect";
  const bossIsHit = feedback === "correct";

  const playerProgressPercent = (playerHP / PLAYER_MAX_HP) * 100;
  const bossProgressPercent = (bossHP / BOSS_MAX_HP) * 100;

  const resetGame = useCallback(() => {
    setCurrentQuestionIndex(0);
    setPlayerHP(PLAYER_MAX_HP);
    setBossHP(BOSS_MAX_HP);
    setSelectedAnswer(null);
    setFeedback(null);
    setGameOver(null);
  }, []);

  // --- AM ȘTERS AMBELE `useEffect` DE AICI ---

  const handleAnswerSubmit = (answerId: number) => {
    if (selectedAnswer !== null || gameOver) return;

    setSelectedAnswer(answerId);
    const isCorrect = answerId === currentQuestion.correctAnswer;

    // Calculează HP-ul nou, dar nu-l seta încă
    const newPlayerHP = isCorrect ? playerHP : Math.max(0, playerHP - 1);
    const newBossHP = isCorrect ? Math.max(0, bossHP - 1) : bossHP;

    // Setează starea vizuală (lovitura)
    if (isCorrect) {
      setFeedback("correct");
      setBossHP(newBossHP);
    } else {
      setFeedback("incorrect");
      setPlayerHP(newPlayerHP);
    }

    // --- LOGICA DE FINAL DE JOC MUTATĂ AICI ---

    // Verifică dacă cineva a pierdut
    if (newPlayerHP <= 0) {
      setTimeout(() => {
        setGameOver("lose");
        toast("Ai fost învins... Mai încearcă!");
      }, 1000); // Așteaptă 1s să se vadă lovitura
      return;
    }

    if (newBossHP <= 0) {
      setTimeout(() => {
        setGameOver("win");
        addCoins(100); // Acordă recompensa AICI
        toast("🎉 VICTORIE! Ai primit 100 de monede!");
      }, 1000);
      return;
    }

    // Dacă nimeni nu a pierdut, treci la următoarea întrebare
    setTimeout(() => {
      const nextQuestionIndex = currentQuestionIndex + 1;

      if (nextQuestionIndex < quiz.length) {
        setCurrentQuestionIndex(nextQuestionIndex);
        setSelectedAnswer(null);
        setFeedback(null);
      } else {
        // A terminat toate întrebările și nimeni nu are HP 0
        setGameOver("win");
        addCoins(100); // Acordă recompensa AICI
        toast("🎉 VICTORIE! Ai primit 100 de monede!");
      }
    }, 1500); // Așteaptă 1.5s
  };

  // --- Componenta pentru Overlay (VICTORIE și ÎNFRÂNGERE) ---
  const GameOverOverlay = () => {
    if (gameOver === "win") {
      return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center text-white p-4 backdrop-blur-md bg-black/50 overflow-hidden animate-fade-in">
          <ConfettiAnimation />
          <div className="z-10 text-center space-y-6">
            <h2 className="text-7xl font-bold retro drop-shadow-lg animate-bounce-slow">
              VICTORIE!
            </h2>
            <p className="text-3xl font-semibold">
              Ai învins boss-ul "{subject}"!
            </p>
            {/* --- TEXT ACTUALIZAT CU RECOMPENSA --- */}
            <p className="text-2xl font-semibold text-yellow-300 retro">
              +100 Monede 🪙
            </p>

            <Button
              onClick={resetGame}
              className="px-10 py-5 text-xl bg-white text-black hover:bg-gray-200 retro border-2 border-black"
            >
              Joacă din nou
            </Button>
            <Button
              onClick={() => navigate({ to: "/lesson" })}
              className="ml-4 px-10 py-5 text-xl bg-white text-black hover:bg-gray-200 retro border-2 border-black"
            >
              Înapoi la Lecții
            </Button>
          </div>
        </div>
      );
    }

    if (gameOver === "lose") {
      return (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center p-4 font-mono overflow-hidden">
          <div className="absolute inset-0 z-30 bg-red-900/70 backdrop-blur-md animate-pulse"></div>
          <div className="relative z-40 text-center space-y-6 text-white">
            <h2 className="text-8xl font-bold retro drop-shadow-lg text-red-300 animate-glitch">
              GAME OVER
            </h2>
            <p className="text-3xl text-red-200">AI FOST ÎNVINS!</p>
            <p className="text-xl">
              Nu te descuraja, chiar și cei mai mari eroi eșuează uneori. Învață
              din greșeli și revino mai puternic!
            </p>

            <Button
              onClick={resetGame}
              className="px-10 py-5 text-xl bg-white text-black hover:bg-gray-200 retro border-2 border-black"
            >
              Reîncearcă
            </Button>
            <Button
              onClick={() => navigate({ to: "/lesson" })}
              className="ml-4 px-10 py-5 text-xl bg-white text-black hover:bg-gray-200 retro border-2 border-black"
            >
              Înapoi la Lecții
            </Button>
          </div>
        </div>
      );
    }

    return null; // Nu afișa nimic dacă jocul e în desfășurare
  };

  // --- ECRANUL PRINCIPAL DE LUPTĂ (Randează mereu) ---
  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8 space-y-6 text-center relative">
      {/* --- Aici se randează overlay-ul PESTE joc --- */}
      <GameOverOverlay />
      <h1 className="text-5xl font-bold retro text-yellow-500 drop-shadow-lg">
        BOSS BATTLE: {subject.toUpperCase()}
      </h1>
      <p className="text-lg text-muted-foreground">
        Învinge-l pe Lordul Întrebărilor pentru a-ți demonstra cunoștinle!
      </p>
      {/* HP Bars */}
      <div className="flex justify-around items-center my-8 w-full max-w-4xl">
        <div className="flex flex-col items-center">
          <div
            className={`
              w-32 h-32 pixelated 
              bg-[url('/hero.png')] 
              bg-contain bg-no-repeat bg-center
              ${playerIsHit ? "animate-hit" : ""}
            `}
            role="img"
            aria-label="Erou"
          />
          <h3 className="text-2xl font-bold retro mt-2">Eroul</h3>

          <Progress
            key={`player-${playerHP}`}
            value={playerProgressPercent}
            className="w-40 h-6 bg-neutral-700 border-2 border-black [&>div]:bg-green-500"
          />
          <span className="text-lg retro mt-1">
            {playerHP} / {PLAYER_MAX_HP} HP
          </span>
        </div>
        <span className="text-4xl font-bold retro text-red-500 px-8">VS</span>
        <div className="flex flex-col items-center">
          <div
            className={`
              w-40 h-40 pixelated 
              bg-[url('/hero.png')] 
              bg-contain bg-no-repeat bg-center
              ${bossIsHit ? "animate-hit" : ""}
            `}
            role="img"
            aria-label="Boss"
          />
          <h3 className="text-2xl font-bold retro mt-2">Boss</h3>

          <Progress
            key={`boss-${bossHP}`}
            value={bossProgressPercent}
            className="w-40 h-6 bg-neutral-700 border-2 border-black [&>div]:bg-red-500"
          />
          <span className="text-lg retro mt-1">
            {bossHP} / {BOSS_MAX_HP} HP
          </span>
        </div>
      </div>
      {/* Question Card */}
      <Card className="shadow-lg retro-border-3 w-full max-w-4xl">
        <CardHeader>
          <CardTitle className="text-3xl retro text-blue-500">
            Întrebarea {currentQuestionIndex + 1} / {quiz.length}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-xl font-semibold mb-4">
            {currentQuestion.question}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.possibleAnswers.map((answer) => (
              <Button
                key={answer.id}
                onClick={() => handleAnswerSubmit(answer.id)}
                disabled={selectedAnswer !== null}
                className="h-auto p-4 text-left justify-start whitespace-normal text-lg retro"
              >
                {answer.text}
              </Button>
            ))}
          </div>
          {feedback && (
            <Alert className="mt-4 retro-border-2">
              <AlertTitle>
                {feedback === "correct" ? "Corect!" : "Greșit!"}
              </AlertTitle>
              <AlertDescription>
                {feedback === "correct"
                  ? "Ai aplicat o lovitură puternică boss-ului!"
                  : "Ai fost lovit! Mai încearcă."}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Route export
export const Route = createFileRoute("/boss-battle/$subject/")({
  component: BossBattlePage,
});

// --- Componenta pentru Animația Confetti (separată) ---
function ConfettiAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-white rounded-full opacity-0 animate-confetti"
          style={{
            width: `${Math.random() * 10 + 5}px`,
            height: `${Math.random() * 10 + 5}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            backgroundColor: `hsl(${Math.random() * 360}, 70%, 70%)`,
          }}
        />
      ))}
    </div>
  );
}
