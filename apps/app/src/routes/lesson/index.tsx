// app/routes/lesson.tsx (sau cum se numește fișierul tău)
import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import React from "react";

// --- Import lessons data for different subjects ---
import lessonsMateData from "../../../public/lessons_mate.json";
import lessonsFizicaData from "../../../public/lessons.json"; // Default physics
import "~/components/ui/8bit/styles/retro.css";

// --- Importă noile hook-uri și componente ---
import { usePersonalizeLesson, useGenerateClarification } from "../api/helper/gemini";
import { Streamdown } from "streamdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import { toast } from "sonner";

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
import { ScrollArea } from "../../components/ui/8bit/scroll-area";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../../components/ui/8bit/alert";

// --- Importuri DIALOG (MODAL) ---
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/8bit/dialog";
import Dialogue from "../../components/ui/8bit/blocks/dialogue";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectValue,
  SelectTrigger,
} from "~/components/ui/8bit/select";

// --- Definirea Tipurilor ---
interface Lesson {
  title: string;
  text: string;
  image: string | null;
}

// --- Componenta Principală a Paginii ---

function LessonBrowserPage() {
  const search = Route.useSearch();
  const subject = search['subject'];
  
  // Select lessons based on subject
  const getLessonsForSubject = (subjectId: string) => {
    switch (subjectId) {
      case "matematica":
        return lessonsMateData.slice(0, 10) as Lesson[]; // Use first 10 for demo
      case "fizica":
        return lessonsFizicaData as Lesson[];
      case "geometrie":
        // For now, use math lessons as geometry placeholder
        return lessonsMateData.slice(10, 20) as Lesson[];
      default:
        return lessonsFizicaData as Lesson[];
    }
  };

  const lessons = getLessonsForSubject(subject || "matematica");

  const personalizeMutation = usePersonalizeLesson();
  const clarificationMutation = useGenerateClarification();

  // --- State-uri (neschimbate) ---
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

  // Scroll to bottom whenever conversation history changes
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]",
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
            toast.success("Lecția a fost personalizată cu succes!");
          } else {
            toast.error(`Eroare la personalizare: ${data.error}`);
          }
        },
        onError: (error) => {
          toast.error(`Eroare de rețea: ${error.message}`);
        },
      },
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
      setConversationHistory([]);
      clarificationMutation.reset();

      // Use requestAnimationFrame for better performance
      requestAnimationFrame(() => {
        setDialogOpen(true);
      });
    }
  };

  const handleClarificationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!highlightedText || !selectedLesson || !clarificationQuestion.trim()) {
      toast.error(
        "A apărut o eroare, te rog re-selectează textul și pune o întrebare."
      );
      return;
    }

    // Add user question to conversation history
    const userMessage = clarificationQuestion;
    setConversationHistory((prev) => [...prev, { role: "user", content: userMessage }]);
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
            // Add AI response to conversation history
            setConversationHistory((prev) => [
              ...prev,
              {
                role: "assistant",
                content: data.clarificationText ?? "Eroare: Nu am primit un răspuns.",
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
      },
    );
  };

  // --- Randare JSX ---
  const getSubjectTitle = (subjectId: string) => {
    switch (subjectId) {
      case "matematica":
        return "📐 Matematică";
      case "fizica":
        return "⚛️ Fizică";
      case "geometrie":
        return "📏 Geometrie";
      default:
        return "📚 Lecții";
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-5xl md:text-6xl font-bold retro">
          {getSubjectTitle(subject || "matematica")}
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
            Selectează o lecție din listă pentru a începe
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
                {lessons.map((lesson: Lesson) => (
                  <SelectItem key={lesson.title} value={lesson.title}>
                    {lesson.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Alert variant="destructive">
              <AlertTitle>Eroare</AlertTitle>
              <AlertDescription>Nu s-au putut încărca lecțiile.</AlertDescription>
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
                Cum ai vrea să fie această lecție? (Ex: "mai simplă", "pentru un copil",
                "mai detaliată")
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handlePersonalizeSubmit}
                className="flex flex-col md:flex-row gap-6"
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
                  className="h-11 px-8 font-semibold"
                >
                  {personalizeMutation.isPending
                    ? "Se personalizează..."
                    : "Personalizează"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-3xl">
                  📝 {selectedLesson.title}
                </CardTitle>
              </div>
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
                  <Streamdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                    {displayedText}
                  </Streamdown>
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
                                  <Streamdown
                                    remarkPlugins={[remarkMath]}
                                    rehypePlugins={[rehypeKatex]}
                                  >
                                    {message.content}
                                  </Streamdown>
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
                  <form onSubmit={handleClarificationSubmit} className="border-t pt-4">
                    <div className="flex gap-2">
                      <Textarea
                        id="clarificationQuestion"
                        value={clarificationQuestion}
                        onChange={(e) => setClarificationQuestion(e.target.value)}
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
                          clarificationMutation.isPending || !clarificationQuestion.trim()
                        }
                        className="self-end"
                      >
                        Trimite
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Apasă Enter pentru a trimite, Shift+Enter pentru linie nouă
                    </p>
                  </form>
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
  validateSearch: (search: Record<string, unknown>) => {
    return {
      subject: (search['subject'] as string) || "matematica",
    };
  },
});
