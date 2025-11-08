// app/routes/lesson.tsx (sau cum se numește fișierul tău)
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import React from "react";

// --- Import lessons data directly ---
import lessonsData from "../../../public/lessons.json";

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
import { Label } from "../../components/ui/8bit/label";
// --- Importuri DIALOG (MODAL) ---
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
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
  const lessons = lessonsData as Lesson[];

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

  /**
   * --- MODIFICAT ---
   * Apelat când utilizatorul dă drumul la mouse deasupra textului lecției
   */
  const handleTextSelection = () => {
    const selection = window.getSelection();
    const text = selection?.toString().trim() ?? "";

    // Only proceed if there's actual selected text and dialog is not already open
    if (text.length > 0 && !dialogOpen) {
      setHighlightedText(text);
      setClarificationQuestion("");
      setClarificationResponse(null);
      clarificationMutation.reset();

      // Use requestAnimationFrame for better performance
      requestAnimationFrame(() => {
        setDialogOpen(true);
      });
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
            setClarificationResponse(data.clarificationText ?? null);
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
          {lessons && lessons.length > 0 ? (
            <ScrollArea className="w-full whitespace-nowrap rounded-md">
              <div className="flex space-x-2 pb-4">
                {lessons.map((lesson: Lesson) => (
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
                  onMouseUp={handleTextSelection}
                  className="prose prose-lg dark:prose-invert max-w-none cursor-text select-text"
                >
                  <Streamdown>{displayedText}</Streamdown>
                </article>

                {/* --- MODIFICARE: Am eliminat 'onInteractOutside' --- */}
                <DialogContent className="sm:max-w-[600px]">
                  <form onSubmit={handleClarificationSubmit}>
                    <DialogHeader>
                      <DialogTitle>AI, explică-mi!</DialogTitle>
                      <DialogDescription>Ai selectat:</DialogDescription>
                      <div className="mt-2 p-3 bg-gray-100 dark:bg-gray-800 rounded border-l-4 border-gray-400 dark:border-gray-600">
                        <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                          "{highlightedText?.substring(0, 150)}..."
                        </p>
                      </div>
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
                            <Streamdown>{clarificationResponse}</Streamdown>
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
