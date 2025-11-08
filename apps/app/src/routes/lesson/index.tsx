// app/routes/lesson.tsx (sau cum se numește fișierul tău)
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

// --- Importă noile hook-uri și componente ---
import {
  usePersonalizeLesson,
  useGenerateClarification,
} from "../api/helper/gemini";
import ReactMarkdown from "react-markdown";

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
import { ScrollArea, ScrollBar } from "../../components/ui/8bit/scroll-area";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../../components/ui/8bit/alert";
import React from "react";
import { Label } from "../../components/ui/8bit/label";
// --- Importuri DIALOG (MODAL) ---
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "../../components/ui/8bit/dialog";

// --- Definirea Tipurilor ---
interface Lesson {
  title: string;
  text: string;
  image: string | null;
}

// --- Componenta Principală a Paginii ---

function LessonBrowserPage() {
  // --- Hook-uri (neschimbate) ---
  const {
    data: lessons,
    isLoading: isLoadingLessons,
    error: lessonsError,
  } = useQuery<Lesson[]>({
    queryKey: ["lessons"],
    queryFn: () =>
      fetch("/lessons.json").then((res) => {
        if (!res.ok) throw new Error("Nu am putut încărca /lessons.json");
        return res.json();
      }),
  });

  const personalizeMutation = usePersonalizeLesson();
  const clarificationMutation = useGenerateClarification();

  // --- State-uri (neschimbate) ---
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [displayedText, setDisplayedText] = useState<string | null>(null);
  const [stylePrompt, setStylePrompt] = useState("");
  const [highlightedText, setHighlightedText] = useState<string | null>(null);
  const [clarificationQuestion, setClarificationQuestion] = useState("");
  const [clarificationResponse, setClarificationResponse] = useState<
    string | null
  >(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // --- Handlere ---
  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setDisplayedText(lesson.text);
    setStylePrompt("");
    setHighlightedText(null);
    setClarificationQuestion("");
    setClarificationResponse(null);
    setDialogOpen(false);
    personalizeMutation.reset();
    clarificationMutation.reset();
  };

  const handlePersonalizeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHighlightedText(null);
    setClarificationResponse(null);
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
            setDisplayedText(data.newLessonText);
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

  /**
   * --- MODIFICAT ---
   * Apelat când utilizatorul dă drumul la mouse deasupra textului lecției
   */
  const handleTextSelection = (e: React.MouseEvent<HTMLElement>) => {
    // Acceptă evenimentul
    const selection = window.getSelection();
    const text = selection?.toString().trim() ?? "";

    if (text.length > 0) {
      // e.stopPropagation(); // <-- Am șters asta

      setHighlightedText(text); // Salvează textul
      setClarificationQuestion(""); // Resetează întrebarea
      setClarificationResponse(null); // Resetează răspunsul
      clarificationMutation.reset();

      // FIX: Punem deschiderea dialogului într-un setTimeout
      // pentru a lăsa evenimentul 'mouseup' să se termine complet.
      setTimeout(() => {
        setDialogOpen(true);
      }, 0); // 0 milisecunde este suficient
    }
  };

  const handleClarificationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setClarificationResponse(null);

    if (!highlightedText || !selectedLesson || !clarificationQuestion.trim()) {
      alert(
        "A apărut o eroare, te rog re-selectează textul și pune o întrebare."
      );
      return;
    }

    clarificationMutation.mutate(
      {
        lessonContent: selectedLesson.text,
        highlightedText: highlightedText,
        question: clarificationQuestion,
      },
      {
        onSuccess: (data) => {
          if (data.success) {
            setClarificationResponse(data.clarificationText);
          } else {
            setClarificationResponse(`Eroare de la AI: ${data.error}`);
          }
        },
        onError: (error) => {
          setClarificationResponse(`Eroare de rețea: ${error.message}`);
        },
      }
    );
  };

  // --- Randare JSX ---

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-6">
      <h1 className="text-4xl font-bold text-center">Browser de Lecții</h1>

      {/* --- 1. Bara Orizontală de Selecție (neschimbată) --- */}
      <Card>
        <CardHeader>
          <CardTitle>Alege o Lecție</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoadingLessons && <p>Se încarcă lecțiile...</p>}
          {lessonsError && (
            <Alert variant="destructive">
              <AlertTitle>Eroare</AlertTitle>
              <AlertDescription>{lessonsError.message}</AlertDescription>
            </Alert>
          )}
          {lessons && (
            <ScrollArea className="w-full whitespace-nowrap rounded-md">
              <div className="flex space-x-2 pb-4">
                {lessons.map((lesson) => (
                  <Button
                    key={lesson.title}
                    onClick={() => handleLessonSelect(lesson)}
                  >
                    {lesson.title}
                  </Button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* --- Afișează restul paginii doar dacă o lecție e selectată --- */}
      {selectedLesson && (
        <>
          {/* --- 2. Formularul de Personalizare (neschimbat) --- */}
          <Card>
            <CardHeader>
              <CardTitle>Personalizează Lecția</CardTitle>
              <CardDescription>
                Cum ai vrea să fie această lecție? (Ex: "mai simplă", "pentru un
                copil")
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handlePersonalizeSubmit}
                className="flex space-x-2"
              >
                <Input
                  id="stylePrompt"
                  value={stylePrompt}
                  onChange={(e) => setStylePrompt(e.target.value)}
                  placeholder="Ce stil dorești pentru această lecție?"
                  className="flex-1"
                />
                <Button type="submit" disabled={personalizeMutation.isPending}>
                  {personalizeMutation.isPending
                    ? "Se personalizează..."
                    : "Personalizează"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* --- 3. Markdown Previewer (MODIFICAT) --- */}
          <Card>
            <CardHeader>
              <CardTitle>{selectedLesson.title}</CardTitle>
              {personalizeMutation.data?.success && (
                <Alert variant="default" className="bg-green-100">
                  <AlertDescription>
                    Textul a fost actualizat cu stilul tău!
                  </AlertDescription>
                </Alert>
              )}
            </CardHeader>
            <CardContent>
              {/* --- MODIFICARE: Am eliminat <DialogTrigger> --- */}
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <article
                  onMouseUp={(e) => handleTextSelection(e)} // <-- Evenimentul este direct pe articol
                  className="prose prose-lg dark:prose-invert max-w-none"
                >
                  <ReactMarkdown>{displayedText}</ReactMarkdown>
                </article>

                {/* --- MODIFICARE: Am eliminat 'onInteractOutside' --- */}
                <DialogContent className="sm:max-w-[600px]">
                  <form onSubmit={handleClarificationSubmit}>
                    <DialogHeader>
                      <DialogTitle>AI, explică-mi!</DialogTitle>
                      <DialogDescription>
                        Ai selectat:
                        <blockquote className="mt-2 p-2 bg-gray-100 dark:bg-gray-800 rounded">
                          "{highlightedText?.substring(0, 150)}..."
                        </blockquote>
                      </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                      <Label
                        htmlFor="clarificationQuestion"
                        className="font-semibold"
                      >
                        Care este întrebarea ta?
                      </Label>
                      <Textarea
                        id="clarificationQuestion"
                        value={clarificationQuestion}
                        onChange={(e) =>
                          setClarificationQuestion(e.target.value)
                        }
                        placeholder="Ex: 'Poți să-mi dai un alt exemplu?', 'Ce înseamnă acest termen?'"
                        className="h-24"
                      />
                    </div>

                    <DialogFooter>
                      <Button
                        type="submit"
                        disabled={clarificationMutation.isPending}
                      >
                        {clarificationMutation.isPending
                          ? "Se gândește..."
                          : "Întreabă AI-ul"}
                      </Button>
                    </DialogFooter>
                  </form>

                  <div className="mt-4">
                    {clarificationMutation.isPending && (
                      <p>Se încarcă răspunsul...</p>
                    )}

                    {clarificationResponse && (
                      <ScrollArea className="h-[250px] w-full rounded-md border p-4">
                        <Alert
                          variant={
                            clarificationMutation.data?.success
                              ? "default"
                              : "destructive"
                          }
                        >
                          <AlertTitle>Răspunsul AI-ului:</AlertTitle>
                          <AlertDescription className="prose prose-sm max-w-none">
                            <ReactMarkdown>
                              {clarificationResponse}
                            </ReactMarkdown>
                          </AlertDescription>
                        </Alert>
                      </ScrollArea>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

// Exportarea rutei
export const Route = createFileRoute("/lesson/")({
  component: LessonBrowserPage,
});
