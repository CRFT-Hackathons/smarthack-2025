// {
//     "success": true,
//     "quiz": [
//       {
//         "question": "Câte simboluri, numite cifre arabe, stau la baza scrierii numerelor naturale în sistemul zecimal?",
//         "possibleAnswers": [
//           {
//             "id": 1,
//             "text": "Nouă"
//           },
//           {
//             "id": 2,
//             "text": "Zece"
//           },
//           {
//             "id": 3,
//             "text": "O sută"
//           },
//           {
//             "id": 4,
//             "text": "Douăzeci"
//           }
//         ],
//         "correctAnswer": 2
//       },
//       {
//         "question": "Ce face ca scrierea numerelor în baza zece să fie considerată o scriere pozițională?",
//         "possibleAnswers": [
//           {
//             "id": 1,
//             "text": "Faptul că zece unități de un anumit ordin formează o unitate de ordin imediat superior."
//           },
//           {
//             "id": 2,
//             "text": "Poziția ocupată de fiecare cifră este crucială, reprezentând un anumit ordin."
//           },
//           {
//             "id": 3,
//             "text": "Gruparea cifrelor în clase de câte trei de la dreapta la stânga."
//           }
//         ],
//         "correctAnswer": 2
//       },
//       {
//         "question": "Conform textului, cum se grupează cifrele unui număr natural pentru a fi citit și care este ordinea corectă a claselor de la dreapta la stânga?",
//         "possibleAnswers": [
//           {
//             "id": 1,
//             "text": "Cifrele se grupează câte două de la stânga la dreapta; Ordinea claselor este: unități, zeci, sute."
//           },
//           {
//             "id": 2,
//             "text": "Cifrele se grupează câte trei de la dreapta spre stânga; Ordinea claselor este: unități, mii, milioane, miliarde."
//           },
//           {
//             "id": 3,
//             "text": "Cifrele se grupează câte trei de la stânga la dreapta; Ordinea claselor este: sute, zeci, unități."
//           },
//           {
//             "id": 4,
//             "text": "Cifrele se grupează câte patru de la dreapta spre stânga; Ordinea claselor este: unități, mii."
//           }
//         ],
//         "correctAnswer": 2
//       },
//       {
//         "question": "Care este descompunerea zecimală corectă pentru un număr natural de forma `mnp`, unde `m`, `n` și `p` sunt cifre?",
//         "possibleAnswers": [
//           {
//             "id": 1,
//             "text": "`m + n + p`"
//           },
//           {
//             "id": 2,
//             "text": "`100 · m + 10 · n + p`"
//           },
//           {
//             "id": 3,
//             "text": "`10 · m + 100 · n + p`"
//           },
//           {
//             "id": 4,
//             "text": "`m · n · p`"
//           }
//         ],
//         "correctAnswer": 2
//       },
//       {
//         "question": "În numărul natural **23 472 508 216**, ce ordin reprezintă cifra '4'?",
//         "possibleAnswers": [
//           {
//             "id": 1,
//             "text": "Ordinul zecilor de miliarde"
//           },
//           {
//             "id": 2,
//             "text": "Ordinul unităților de milioane"
//           },
//           {
//             "id": 3,
//             "text": "Ordinul sutelor de milioane"
//           },
//           {
//             "id": 4,
//             "text": "Ordinul sutelor"
//           }
//         ],
//         "correctAnswer": 3
//       }
//     ]
//   }

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  useGenerateQuiz,
} from "./api/helper/gemini";
import React from "react";

export const Route = createFileRoute("/test-quiz")({
  component: TestQuizPage,
});

import { createRoute } from "@tanstack/react-router";
// Importă doar hook-ul de care avem nevoie

// --- Definirea Tipurilor ---
interface QuizSuccessResponse {
  success: true;
  quiz: Array<{
    question: string;
    possibleAnswers: string[];
    correctAnswer: string;
  }>;
}

interface QuizErrorResponse {
  success: false;
  error: string;
}

type QuizApiResponse = QuizSuccessResponse | QuizErrorResponse;

// --- Stiluri Ajutătoare ---
const sectionStyle: React.CSSProperties = {
  marginBottom: "2rem",
  border: "1px solid #ddd",
  padding: "1.5rem",
  borderRadius: "8px",
};

const preStyle = (success: boolean): React.CSSProperties => ({
  background: "#f4f4f4",
  padding: "1rem",
  borderRadius: "8px",
  whiteSpace: "pre-wrap",
  border: success ? "2px solid green" : "2px solid red",
  marginTop: "1rem",
});

const buttonStyle: React.CSSProperties = {
  padding: "0.5rem 1rem",
  fontSize: "1rem",
  cursor: "pointer",
  background: "purple",
  color: "white",
};

// --- Componenta Principală a Paginii ---
function TestQuizPage() {
  // Hook-ul pentru mutația de quiz
  const quizMutation = useGenerateQuiz();

  // --- State-uri pentru Input-urile Formularului ---
  const [lessonTexts, setLessonTexts] = useState("");
  const [numQuestions, setNumQuestions] = useState(3);
  const [difficulty, setDifficulty] = useState(5);

  // State pentru a stoca răspunsul de la server
  const [quizApiResponse, setQuizApiResponse] =
    useState<QuizApiResponse | null>(null);

  /**
   * Handler pentru trimiterea formularului de generare quiz
   */
  const handleGenerateQuizSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setQuizApiResponse(null); // Resetează răspunsul anterior

    // 1. Procesează textul din textarea
    // Împarte lecțiile pe baza unui separator; aici folosim "---"
    // Filtrează string-urile goale
    const lessonsArray = lessonTexts
      .split("---")
      .map((text) => text.trim())
      .filter((text) => text.length > 0);

    if (lessonsArray.length === 0) {
      alert("Te rog adaugă textul pentru cel puțin o lecție.");
      return;
    }

    // 2. Apelează mutația cu datele din formular
    quizMutation.mutate(
      {
        lessonTexts: lessonsArray,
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

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", lineHeight: 1.6 }}>
      <h2>🧪 Testare Generator de Quiz-uri</h2>
      <p>
        Adaugă textul uneia sau mai multor lecții în căsuța de mai jos. Dacă
        adaugi mai multe lecții, separă-le printr-o linie care conține trei
        cratime (---).
      </p>

      {/* --- Formular pentru Generare Quiz --- */}
      <form onSubmit={handleGenerateQuizSubmit} style={sectionStyle}>
        <h3>Generează un Quiz</h3>

        {/* Placeholder-ul pentru lecții */}
        <div style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="lessonTexts"
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "bold",
            }}
          >
            Textul Lecțiilor (separă cu '---')
          </label>
          <textarea
            id="lessonTexts"
            value={lessonTexts}
            onChange={(e) => setLessonTexts(e.target.value)}
            placeholder="Introduceți textul primei lecții aici...

---
Introduceți textul celei de-a doua lecții aici..."
            required
            style={{
              width: "100%",
              minHeight: "200px",
              fontFamily: "monospace",
              padding: "0.5rem",
            }}
          />
        </div>

        <div style={{ display: "flex", gap: "2rem", marginBottom: "1rem" }}>
          <div>
            <label
              htmlFor="numQuestions"
              style={{ display: "block", marginBottom: "0.5rem" }}
            >
              Număr de Întrebări:
            </label>
            <input
              type="number"
              id="numQuestions"
              value={numQuestions}
              onChange={(e) => setNumQuestions(parseInt(e.target.value, 10))}
              min="1"
              max="20"
              required
              style={{ padding: "0.5rem" }}
            />
          </div>

          <div>
            <label
              htmlFor="difficulty"
              style={{ display: "block", marginBottom: "0.5rem" }}
            >
              Dificultate: {difficulty}/10
            </label>
            <input
              type="range"
              id="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(parseInt(e.target.value, 10))}
              min="1"
              max="10"
              required
              style={{ width: "200px" }}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={quizMutation.isPending}
          style={buttonStyle}
        >
          {quizMutation.isPending
            ? "Se generează quiz-ul..."
            : "Generează Quiz"}
        </button>
      </form>

      {/* --- Secțiunea de Rezultate Quiz --- */}
      <div style={{ marginTop: "2rem" }}>
        <h3>Răspuns Quiz:</h3>
        {quizMutation.isPending && (
          <p>Se generează quiz-ul, te rog așteaptă...</p>
        )}

        {quizApiResponse && (
          <pre style={preStyle(quizApiResponse.success)}>
            {JSON.stringify(quizApiResponse, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}
