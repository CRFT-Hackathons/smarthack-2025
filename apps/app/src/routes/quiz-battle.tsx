// app/routes/1v1-battle.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import React from "react";
import { useGenerateQuiz } from "./api/helper/gemini";
// Importă hook-ul de generare a quiz-ului

export const Route = createFileRoute("/quiz-battle")({
  component: BattleQuizPage,
});
// --- Tipuri de Date (Actualizate) ---
interface Answer {
    id: number;
    text: string;
  }
  
  interface Question {
    question: string;
    possibleAnswers: Answer[]; // Actualizat: array de obiecte Answer
    correctAnswer: number;     // Actualizat: number (este un ID)
  }
  
  type GameStatus = "idle" | "loadingQuiz" | "playing" | "gameOver";
  
  // --- Componente de UI Ajutătoare (Neschimbate) ---
  
  // O componentă simplă pentru bara de viață
  const HealthBar = ({ label, health }: { label: string; health: number }) => {
    const healthColor = health > 60 ? "green" : health > 30 ? "orange" : "red";
    return (
      <div style={{ margin: "10px", width: "200px" }}>
        <strong>{label}</strong>
        <div style={{ border: "1px solid #ccc", borderRadius: "4px" }}>
          <div
            style={{
              width: `${health}%`,
              height: "20px",
              backgroundColor: healthColor,
              transition: "width 0.5s ease",
              borderRadius: "4px",
            }}
          />
        </div>
        <p>{health} HP</p>
      </div>
    );
  };
  
  // --- Componenta Principală a Paginii ---
  
  function BattleQuizPage() {
    const quizMutation = useGenerateQuiz();
  
    // --- Starea Jocului ---
    const [lessonText, setLessonText] = useState("");
    const [gameStatus, setGameStatus] = useState<GameStatus>("idle");
    const [quiz, setQuiz] = useState<Question[]>([]); // Tipul Question este actualizat
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
    // --- Starea Luptei ---
    const [playerHealth, setPlayerHealth] = useState(100);
    const [botHealth, setBotHealth] = useState(100);
    const [battleLog, setBattleLog] = useState<string[]>([]);
    const [winner, setWinner] = useState<"Player" | "Bot" | "Draw" | null>(null);
  
    const DAMAGE_AMOUNT = 34;
  
    /**
     * Începe bătălia: generează quiz-ul și resetează starea
     */
    const handleStartBattle = () => {
      if (!lessonText.trim()) {
        alert("Te rog adaugă textul lecției în placeholder.");
        return;
      }
      
      setGameStatus("loadingQuiz");
      setBattleLog([]);
  
      quizMutation.mutate(
        {
          lessonTexts: [lessonText],
          numberOfQuestions: 5,
          difficulty: 6,
        },
        {
          onSuccess: (data) => {
            if (data.success && data.quiz &&data.quiz.length > 0) {
              setQuiz(data.quiz as Question[]); // Setează quiz-ul cu noua structură
              setCurrentQuestionIndex(0);
              setPlayerHealth(100);
              setBotHealth(100);
              setWinner(null);
              setGameStatus("playing");
              setBattleLog(["Bătălia a început!"]);
            } else {
              alert("Eroare: Nu s-a putut genera quiz-ul. Încearcă din nou.");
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
  
    /**
     * Gestionează răspunsul jucătorului și logica luptei (Logică Actualizată)
     */
    const handleAnswer = (selectedAnswerId: number) => { // Acum primește un ID (number)
      const question = quiz[currentQuestionIndex];
  
      // 1. Verifică răspunsul jucătorului (compară ID-uri)
      const isPlayerCorrect = selectedAnswerId === question.correctAnswer;
      
      // Găsește textul răspunsului jucătorului pentru log
      const playerAnswerText = question.possibleAnswers.find(
        (ans) => ans.id === selectedAnswerId
      )?.text || "Răspuns invalid";
  
      // 2. Simulează răspunsul "random" al botului
      const botAnswerIndex = Math.floor(
        Math.random() * question.possibleAnswers.length
      );
      const botAnswerObject = question.possibleAnswers[botAnswerIndex];
      const botAnswerId = botAnswerObject.id; // ID-ul răspunsului botului
      const botAnswerText = botAnswerObject.text; // Textul răspunsului botului
      
      const isBotCorrect = botAnswerId === question.correctAnswer; // Compară ID-uri
  
      // 3. Calculează logica de damage
      let newPlayerHealth = playerHealth;
      let newBotHealth = botHealth;
      // Logul folosește TEXTUL, nu ID-ul
      let logMessage = `[Runda ${currentQuestionIndex + 1}] Tu ai ales "${playerAnswerText}". Bot-ul a ales "${botAnswerText}".`;
  
      if (isPlayerCorrect && !isBotCorrect) {
        // Jucătorul lovește bot-ul
        newBotHealth = Math.max(0, botHealth - DAMAGE_AMOUNT);
        logMessage += " Ai lovit! Bot-ul primește damage.";
      } else if (!isPlayerCorrect && isBotCorrect) {
        // Bot-ul lovește jucătorul
        newPlayerHealth = Math.max(0, playerHealth - DAMAGE_AMOUNT);
        logMessage += " Ai fost lovit! Primești damage.";
      } else if (isPlayerCorrect && isBotCorrect) {
        // Amândoi corect
        logMessage += " Amândoi ați răspuns corect. Nimeni nu primește damage.";
      } else {
        // Amândoi greșit
        logMessage += " Amândoi ați greșit. Nimeni nu primește damage.";
      }
  
      setPlayerHealth(newPlayerHealth);
      setBotHealth(newBotHealth);
      setBattleLog((prevLog) => [...prevLog, logMessage]);
  
      // 4. Verifică starea de final de joc (Neschimbată)
      const nextQuestionIndex = currentQuestionIndex + 1;
      if (
        nextQuestionIndex >= quiz.length ||
        newPlayerHealth <= 0 ||
        newBotHealth <= 0
      ) {
        setGameStatus("gameOver");
        if (newPlayerHealth > newBotHealth) {
          setWinner("Player");
        } else if (newBotHealth > newPlayerHealth) {
          setWinner("Bot");
        } else {
          setWinner("Draw");
        }
      } else {
        // Treci la următoarea întrebare
        setCurrentQuestionIndex(nextQuestionIndex);
      }
    };
  
    /**
     * Resetează jocul (Neschimbată)
     */
    const resetGame = () => {
      setGameStatus("idle");
      setLessonText("");
    };
  
    // --- Interfața de Randare ---
  
    return (
      <div style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "800px", margin: "auto" }}>
        <h1>⚔️ 1v1 Quiz Battle ⚔️</h1>
  
        {/* --- Starea IDLE (Setup) (Neschimbată) --- */}
        {gameStatus === "idle" && (
          <div style={sectionStyle}>
            <h3>Pregătește Bătălia</h3>
            <p>Adaugă textul lecției pe baza căruia vrei să fii testat.</p>
            <textarea
              value={lessonText}
              onChange={(e) => setLessonText(e.target.value)}
              placeholder="Introduceți textul lecției aici..."
              style={{ width: "100%", minHeight: "150px" }}
            />
            <button onClick={handleStartBattle} style={buttonStyle}>
              Start Battle
            </button>
          </div>
        )}
  
        {/* --- Starea LOADING QUIZ (Neschimbată) --- */}
        {gameStatus === "loadingQuiz" && (
          <div style={sectionStyle}>
            <p>Se generează întrebările pentru luptă... te rog așteaptă...</p>
          </div>
        )}
  
        {/* --- Starea PLAYING (Randare Actualizată) --- */}
        {gameStatus === "playing" && quiz[currentQuestionIndex] && (
          <div style={sectionStyle}>
            {/* Health Bars */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <HealthBar label="Player" health={playerHealth} />
              <HealthBar label="Bot" health={botHealth} />
            </div>
  
            {/* Întrebarea Curentă */}
            <div style={{ marginTop: "20px" }}>
              <h3>Întrebarea {currentQuestionIndex + 1} / {quiz.length}</h3>
              <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
                {quiz[currentQuestionIndex].question}
              </p>
            </div>
  
            {/* Opțiuni de Răspuns (Actualizat) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "15px" }}>
              {quiz[currentQuestionIndex].possibleAnswers.map((answer) => ( // 'answer' este acum {id, text}
                <button
                  key={answer.id} // Folosește ID-ul pentru key
                  onClick={() => handleAnswer(answer.id)} // Trimite ID-ul la handler
                  style={answerButtonStyle}
                >
                  {answer.text} {/* Afișează textul */}
                </button>
              ))}
            </div>
          </div>
        )}
  
        {/* --- Starea GAME OVER (Neschimbată) --- */}
        {gameStatus === "gameOver" && (
          <div style={sectionStyle}>
            <h2>Joc Terminat!</h2>
            {winner === "Player" && <h3 style={{ color: "green" }}>🎉 Ai Câștigat! 🎉</h3>}
            {winner === "Bot" && <h3 style={{ color: "red" }}>🤖 Bot-ul a Câștigat... 🤖</h3>}
            {winner === "Draw" && <h3 style={{ color: "gray" }}>⚖️ Egalitate! ⚖️</h3>}
            
            <p>Scor Final:</p>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <HealthBar label="Player" health={playerHealth} />
              <HealthBar label="Bot" health={botHealth} />
            </div>
            
            <button onClick={resetGame} style={buttonStyle}>
              Joacă Din Nou
            </button>
          </div>
        )}
  
        {/* --- Jurnalul Bătăliei (Neschimbat) --- */}
        {battleLog.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h4>Jurnalul Bătăliei:</h4>
            <div
              style={{
                background: "#f4f4f4",
                padding: "10px",
                borderRadius: "4px",
                height: "150px",
                overflowY: "scroll",
                border: "1px solid #ccc",
              }}
            >
              {battleLog.slice().reverse().map((log, index) => (
                <p key={index} style={{ margin: 0, padding: "2px 0", borderBottom: "1px dotted #aaa" }}>
                  {log}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
  
  // --- Stiluri Ajutătoare (Neschimbate) ---
  const sectionStyle: React.CSSProperties = {
    marginBottom: "2rem",
    border: "1px solid #ddd",
    padding: "1.5rem",
    borderRadius: "8px",
  };
  
  const buttonStyle: React.CSSProperties = {
    padding: "0.8rem 1.5rem",
    fontSize: "1.1rem",
    cursor: "pointer",
    background: "purple",
    color: "white",
    border: "none",
    borderRadius: "4px",
    marginTop: "10px"
  };
  
  const answerButtonStyle: React.CSSProperties = {
    padding: "1rem",
    fontSize: "1rem",
    cursor: "pointer",
    background: "#f0f0f0",
    border: "1px solid #ccc",
    borderRadius: "4px",
    textAlign: "left"
  };