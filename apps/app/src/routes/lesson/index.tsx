// app/routes/lesson.tsx (sau cum se numește fișierul tău)
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useRef, useMemo } from "react";
import React from "react";

// --- Import lessons data directly ---
import lessonsData from "../../../public/lessons.json";
import "~/components/ui/8bit/styles/retro.css";

// --- Importă noile hook-uri și componente ---
import {
  usePersonalizeLesson,
  useGenerateClarification,
} from "../api/helper/gemini";
import { Streamdown } from "streamdown";

// --- Importă componentele shadcn/ui ---
import { Button } from "../../components/ui/8bit/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/8bit/card";
import { Input } from "../../components/ui/8bit/input";
import { Textarea } from "../../components/ui/8bit/textarea";
import { ScrollArea } from "../../components/ui/8bit/scroll-area";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../../components/ui/8bit/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/8bit/select";
// --- Importuri DIALOG (MODAL) ---
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/8bit/dialog";
import Dialogue from "../../components/ui/8bit/blocks/dialogue";

// --- Definirea Tipurilor ---
interface Lesson {
  title: string;
  text: string;
  image: string | null;
}

// --- CHEIE PENTRU LOCALSTORAGE ---
const LESSONS_READ_KEY = "lessonsRead"; // Cheie unică pentru localStorage

// --- Componenta Principală a Paginii ---

function LessonBrowserPage() {
  const lessons = lessonsData as Lesson[];
  const navigate = useNavigate();

  const personalizeMutation = usePersonalizeLesson();
  const clarificationMutation = useGenerateClarification();

  // --- State-uri ---
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [displayedText, setDisplayedText] = useState<string | null>(null);
  const [stylePrompt, setStylePrompt] = useState("");
  const [highlightedText, setHighlightedText] = useState<string | null>(null);
  const [clarificationQuestion, setClarificationQuestion] = useState("");
  const [conversationHistory, setConversationHistory] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // --- STATE PENTRU LECȚII CITITE ---
  const [readLessons, setReadLessons] = useState<Set<string>>(new Set());

  // --- Efecte pentru Sincronizarea cu LocalStorage ---
  useEffect(() => {
    try {
      const storedData = localStorage.getItem(LESSONS_READ_KEY);
      if (storedData) {
        setReadLessons(new Set(JSON.parse(storedData)));
      }
    } catch (e) {
      console.error("Failed to parse lessonsRead from localStorage", e);
    }
  }, []);

  useEffect(() => {
    if (readLessons.size > 0 || localStorage.getItem(LESSONS_READ_KEY)) {
      localStorage.setItem(
        LESSONS_READ_KEY,
        JSON.stringify(Array.from(readLessons))
      );
    }
  }, [readLessons]);

  // --- Verifică dacă toate lecțiile sunt citite ---
  const allLessonsRead = useMemo(() => {
    if (!lessons || lessons.length === 0) return false;
    return lessons.length > 0 && readLessons.size === lessons.length;
  }, [readLessons, lessons]);

  // Scroll to bottom
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [conversationHistory, clarificationMutation.isPending]);

  // --- Handlere ---
  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setDisplayedText(lesson.text);
    setStylePrompt("");
    setHighlightedText(null);
    setClarificationQuestion("");
    setConversationHistory([]);
    setDialogOpen(false);
    personalizeMutation.reset();
    clarificationMutation.reset();
    // Nu mai marcăm automat ca citit
  };

  // HANDLER NOU: Pentru butonul de marcare
  const handleMarkAsRead = () => {
    if (selectedLesson) {
      setReadLessons((prevSet) => new Set(prevSet).add(selectedLesson.title));
    }
  };

  const handlePersonalizeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHighlightedText(null);
    setConversationHistory([]);
    setDialogOpen(false);

    if (!selectedLesson || !stylePrompt.trim()) return;

    personalizeMutation.mutate(
      {
        lessonContent: selectedLesson.text,
        stylePrompt: stylePrompt,
      },
      {
        onSuccess: (data) => {
          if (data.success) {
            setDisplayedText(data.newLessonText ?? null);
          } else {
            alert(`Eroare la personalizare: ${data.error}`);
          }
        },
        onError: (error) => {
          alert(`Eroare de rețea: ${error.message}`);
        },
      }
    );
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    const text = selection?.toString().trim() ?? "";

    if (text.length > 0 && !dialogOpen) {
      setHighlightedText(text);
      setClarificationQuestion("");
      setConversationHistory([]);
      clarificationMutation.reset();

      requestAnimationFrame(() => {
        setDialogOpen(true);
      });
    }
  };

  const handleClarificationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!highlightedText || !selectedLesson || !clarificationQuestion.trim()) {
      alert(
        "A apărut o eroare, te rog re-selectează textul și pune o întrebare."
      );
      return;
    }

    const userMessage = clarificationQuestion;
    setConversationHistory((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);
    setClarificationQuestion("");

    clarificationMutation.mutate(
      {
        lessonContent: selectedLesson.text,
        highlightedText: highlightedText,
        question: userMessage,
      },
      {
        onSuccess: (data) => {
          if (data.success) {
            setConversationHistory((prev) => [
              ...prev,
              {
                role: "assistant",
                content:
                  data.clarificationText ?? "Eroare: Nu am primit un răspuns.",
              },
            ]);
          } else {
            setConversationHistory((prev) => [
              ...prev,
              { role: "assistant", content: `Eroare de la AI: ${data.error}` },
            ]);
          }
        },
        onError: (error) => {
          setConversationHistory((prev) => [
            ...prev,
            { role: "assistant", content: `Eroare de rețea: ${error.message}` },
          ]);
        },
      }
    );
  };

  // --- Randare JSX ---

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-5xl md:text-6xl font-bold retro">
          📚 Browser de Lecții
        </h1>
        <p className="text-lg text-muted-foreground">
          Selectează o lecție pentru a începe să înveți
        </p>
      </div>

      {/* --- 1. Dropdown de Selecție --- */}
      <Card className="shadow-lg">
        <CardHeader className="space-y-2">
          <CardTitle className="text-3xl flex items-center gap-2">
            ✨ Alege o Lecție
          </CardTitle>
          <CardDescription className="text-base">
            Lecțiile citite vor fi marcate cu ✅
          </CardDescription>
        </CardHeader>
        <CardContent>
          {lessons && lessons.length > 0 ? (
            <Select
              value={selectedLesson?.title ?? ""}
              onValueChange={(value) => {
                const lesson = lessons.find((l) => l.title === value);
                if (lesson) {
                  handleLessonSelect(lesson);
                }
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selectează o lecție..." />
              </SelectTrigger>
              <SelectContent>
                {lessons.map((lesson: Lesson, index: number) => (
                  <SelectItem key={lesson.title} value={lesson.title}>
                    {/* --- Indicatorul vizual ✅ --- */}
                    {readLessons.has(lesson.title) ? "✅ " : "⏳ "}
                    {lesson.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Alert variant="destructive">
              <AlertTitle>Eroare</AlertTitle>
              <AlertDescription>
                Nu s-au putut încărca lecțiile.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* --- Afișează restul paginii doar dacă o lecție e selectată --- */}
      {selectedLesson && (
        <>
          {/* --- 2. Formularul de Personalizare --- */}
          <Card className="shadow-lg">
            <CardHeader className="space-y-2">
              <CardTitle className="text-2xl flex items-center gap-2">
                🎨 Personalizează Lecția
              </CardTitle>
              <CardDescription className="text-base">
                Cum ai vrea să fie această lecție? (Ex: "mai simplă", "pentru un
                copil", "mai detaliată")
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handlePersonalizeSubmit}
                className="flex flex-col md:flex-row gap-3"
              >
                <Input
                  id="stylePrompt"
                  value={stylePrompt}
                  onChange={(e) => setStylePrompt(e.target.value)}
                  placeholder="Ce stil dorești pentru această lecție?"
                  className="h-12 flex-1"
                />
                <Button
                  type="submit"
                  disabled={personalizeMutation.isPending}
                  className="h-12 px-8 font-semibold"
                >
                  {personalizeMutation.isPending
                    ? "⏳ Se personalizează..."
                    : "✨ Personalizează"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* --- 3. Previewer-ul de Lecție --- */}
          <Card className="shadow-lg">
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-3xl">
                  📝 {selectedLesson.title}
                </CardTitle>
              </div>
              {personalizeMutation.data?.success && (
                <Alert
                  variant="default"
                  className="bg-green-100 dark:bg-green-900/20 border-green-500"
                >
                  <AlertDescription className="flex items-center gap-2">
                    <span>✅</span>
                    <span>Textul a fost actualizat cu stilul tău!</span>
                  </AlertDescription>
                </Alert>
              )}
              <CardDescription className="text-base">
                💡 <strong>Sfat:</strong> Selectează orice text pentru a cere
                clarificări AI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <article
                  onMouseUp={handleTextSelection}
                  className="prose prose-lg dark:prose-invert max-w-none cursor-text select-text"
                >
                  <Streamdown>{displayedText}</Streamdown>
                </article>

                <DialogContent className="sm:max-w-[1000px] max-h-[92vh] flex flex-col">
                  <DialogHeader>
                    <DialogTitle>AI, explică-mi!</DialogTitle>
                    <DialogDescription>Ai selectat:</DialogDescription>
                    <div className="mt-2 p-3 bg-gray-100 dark:bg-gray-800 rounded border-l-4 border-gray-400 dark:border-gray-600">
                      <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                        "{highlightedText?.substring(0, 150)}..."
                      </p>
                    </div>
                  </DialogHeader>

                  {/* Conversation History */}
                  <ScrollArea
                    ref={scrollAreaRef}
                    className="flex-1 my-4 max-h-[600px] overflow-scroll"
                  >
                    <div className="space-y-4 px-4">
                      {conversationHistory.length === 0 && (
                        <div className="text-center text-sm text-muted-foreground py-8">
                          Pune o întrebare despre textul selectat
                        </div>
                      )}
                      {conversationHistory.map((message, index) => (
                        <div key={index}>
                          {message.role === "assistant" ? (
                            <Dialogue
                              player={true}
                              avatarFallback="AI"
                              avatarSrc="https://imgcdn.stablediffusionweb.com/2024/9/12/3e17fdb4-90a1-434c-83cc-d827a0e91fdf.jpg"
                              title="ReLu"
                              description={
                                <div className="prose prose-sm max-w-none dark:prose-invert">
                                  <Streamdown>{message.content}</Streamdown>
                                </div>
                              }
                            />
                          ) : (
                            <Dialogue
                              player={false}
                              avatarSrc="https://i.pinimg.com/736x/5e/cc/84/5ecc84508755b72406a0182fce0b6e46.jpg"
                              avatarFallback="TU"
                              title="Tu"
                              description={message.content}
                            />
                          )}
                        </div>
                      ))}
                      {clarificationMutation.isPending && (
                        <Dialogue
                          player={true}
                          avatarSrc="https://imgcdn.stablediffusionweb.com/2024/9/12/3e17fdb4-90a1-434c-83cc-d827a0e91fdf.jpg"
                          avatarFallback="AI"
                          title="ReLu"
                          description="Se gândește..."
                        />
                      )}
                    </div>
                  </ScrollArea>

                  {/* Input Form */}
                  <form
                    onSubmit={handleClarificationSubmit}
                    className="border-t pt-4"
                  >
                    <div className="flex gap-2">
                      <Textarea
                        id="clarificationQuestion"
                        value={clarificationQuestion}
                        onChange={(e) =>
                          setClarificationQuestion(e.target.value)
                        }
                        placeholder="Pune o întrebare..."
                        className="flex-1 min-h-[60px] max-h-[120px]"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleClarificationSubmit(e as any);
                          }
                        }}
                      />
                      <Button
                        type="submit"
                        disabled={
                          clarificationMutation.isPending ||
                          !clarificationQuestion.trim()
                        }
                        className="self-end"
                      >
                        Trimite
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Apasă Enter pentru a trimite, Shift+Enter pentru linie
                      nouă
                    </p>
                  </form>
                </DialogContent>
              </Dialog>
            </CardContent>

            {/* --- BUTONUL NOU DE MARCARE --- */}
            <CardFooter className="flex justify-end border-t pt-6">
              <Button
                variant={
                  readLessons.has(selectedLesson.title) ? "outline" : "default"
                }
                disabled={readLessons.has(selectedLesson.title)}
                onClick={handleMarkAsRead}
                className="font-semibold"
              >
                {readLessons.has(selectedLesson.title)
                  ? "✅ Lecție Terminată"
                  : "Marchează ca Terminat"}
              </Button>
            </CardFooter>
          </Card>
        </>
      )}

      {/* --- 4. BUTONUL BOSS BATTLE --- */}
      {allLessonsRead && (
        <Card className="shadow-lg border-4 border-red-500 bg-red-100/20 dark:bg-red-900/20">
          <CardHeader>
            <CardTitle className="text-3xl text-center text-red-700 dark:text-red-400 retro">
              ☠️ TOATE LECȚIILE COMPLETATE! ☠️
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-lg text-center font-semibold">
              Ești gata pentru provocarea finală?
            </p>
            <Button
              variant="destructive"
              className="px-16 py-8 text-2xl font-bold retro animate-pulse"
              onClick={() => navigate({ to: "/boss-battle/matematica" })}
            >
              🔥 BOSS BATTLE 🔥
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Exportarea rutei
export const Route = createFileRoute("/lesson/")({
  component: LessonBrowserPage,
});
