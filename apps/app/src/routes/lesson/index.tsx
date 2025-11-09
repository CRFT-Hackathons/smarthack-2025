// app/routes/lesson.tsx (sau cum se numește fișierul tău)
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useRef, useMemo } from "react";
import React from "react";

// --- Import lessons data directly ---
import lessonsMateData from "../../../public/lessons_mate.json";
import lessonsFizicaData from "../../../public/lessons_fizica.json"; // Physics lessons
import curriculumMateData from "../../../public/curriculum.json"; // Matematica curriculum
import curriculumFizicaData from "../../../public/curriculum_fizica.json"; // Fizica curriculum
import curriculumInfoData from "../../../public/curriculum_info.json"; // Informatica curriculum
import "~/components/ui/8bit/styles/retro.css"; // Stilul tău retro

// --- Importă noile hook-uri și componente ---
import {
  usePersonalizeLesson,
  useGenerateClarification,
} from "../api/helper/gemini";
import { Streamdown } from "streamdown";
import remarkMath from "remark-math"; // Pentru formule matematice
import rehypeKatex from "rehype-katex"; // Pentru randarea Katex
import "katex/dist/katex.min.css"; // CSS pentru Katex
import { toast } from "sonner"; // Sistemul de notificări

// --- MODIFICARE: Importă hook-ul pentru monede ---
import { useCoins } from "../../hooks/use-coins";
// --- MODIFICARE: Importă hook-ul pentru statistici ---
import { useStats } from "../../hooks/use-stats";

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

// --- CHEIE PENTRU LOCALSTORAGE ---
// Folosim o cheie dinamică pentru a salva progresul pe fiecare materie
const getLessonsReadKey = (subject: string) => `lessonsRead_${subject}`;

// --- Componenta Principală a Paginii ---

function LessonBrowserPage() {
  const navigate = useNavigate(); // Hook pentru navigare
  const search = Route.useSearch();
  const subject = search["subject"] || null; // Materia curentă
  const chapter = search["chapter"] || null; // Selected chapter

  // --- View mode state ---
  const [viewMode, setViewMode] = useState<"courses" | "chapters" | "lessons" | "loading">(
    subject && chapter ? "lessons" : subject ? "loading" : "courses"
  );

  // Show loading screen when subject is selected but not in lessons view yet
  useEffect(() => {
    if (subject && !chapter && viewMode === "loading") {
      // Simulate loading and show chapter info
      const timer = setTimeout(() => {
        setViewMode("chapters");
      }, 1500); // 1.5 seconds loading
      
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [subject, chapter, viewMode]);

  // --- Logica de încărcare a lecțiilor (din 'main') ---
  const getLessonsForSubject = (subjectId: string) => {
    switch (subjectId) {
      case "matematica":
        return lessonsMateData.slice(0, 10) as Lesson[];
      case "fizica":
        return lessonsFizicaData as Lesson[];
      case "geometrie":
        return lessonsMateData.slice(10, 20) as Lesson[];
      default:
        return lessonsFizicaData as Lesson[];
    }
  };

  const lessons = subject ? getLessonsForSubject(subject) : [];
  const lessonsReadKey = subject ? getLessonsReadKey(subject) : "lessonsRead_default"; // Cheia dinamică pt localStorage

  const personalizeMutation = usePersonalizeLesson();
  const clarificationMutation = useGenerateClarification();

  // --- MODIFICARE: Inițializează hook-urile ---
  const { addCoins } = useCoins();
  const { incrementLessonsCompleted } = useStats(); // <-- INIȚIALIZARE useStats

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
  // 1. Încarcă starea (depinde de 'lessonsReadKey', deci de materie)
  useEffect(() => {
    try {
      const storedData = localStorage.getItem(lessonsReadKey);
      if (storedData) {
        setReadLessons(new Set(JSON.parse(storedData)));
      }
    } catch (e) {
      console.error("Failed to parse lessonsRead from localStorage", e);
    }
  }, [lessonsReadKey]); // Se re-rulează la schimbarea materiei

  // 2. Salvează starea
  useEffect(() => {
    if (readLessons.size > 0 || localStorage.getItem(lessonsReadKey)) {
      localStorage.setItem(
        lessonsReadKey,
        JSON.stringify(Array.from(readLessons))
      );
    }
  }, [readLessons, lessonsReadKey]);

  // --- Verifică dacă toate lecțiile sunt citite ---
  const allLessonsRead = useMemo(() => {
    if (!lessons || lessons.length === 0) return false;
    // Verifică dacă toate titlurile lecțiilor CURENTE sunt în setul de citite
    return lessons.every((lesson) => readLessons.has(lesson.title));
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
  };

  // --- MODIFICARE: Adaugă incrementLessonsCompleted ---
  const handleMarkAsRead = () => {
    if (selectedLesson) {
      // Verificare de siguranță (deși butonul e dezactivat)
      if (readLessons.has(selectedLesson.title)) {
        return;
      }

      // Marchează ca citit
      setReadLessons((prevSet) => new Set(prevSet).add(selectedLesson.title));

      // Adaugă monedele
      addCoins(10);

      // --- ADAUGĂ LA STATISTICI ---
      incrementLessonsCompleted();

      // Afișează notificare de succes
      toast.success(`Lecție Terminată! Ai primit 10 monede 🪙`);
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
            toast.success("Lecția a fost personalizată cu succes!");
          } else {
            toast.error(`Eroare la personalizare: ${data.error}`);
          }
        },
        onError: (error) => {
          toast.error(`Eroare de rețea: ${error.message}`);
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
      toast.error(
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

  // Funcție pentru titlul dinamic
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

  // Get curriculum data based on subject
  const getCurriculumData = useMemo(() => {
    switch (subject) {
      case "matematica":
        return curriculumMateData as any;
      case "fizica":
        return curriculumFizicaData as any;
      case "geometrie":
        return curriculumMateData as any; // Use math for geometry
      case "informatica":
        return curriculumInfoData as any;
      default:
        return curriculumMateData as any;
    }
  }, [subject]);

  // Get curriculum chapters
  const curriculumChapters = useMemo(() => {
    const skillTree = getCurriculumData.skillTree?.["Matematică"] || 
                      getCurriculumData.skillTree?.["Fizică"] ||
                      getCurriculumData.skillTree?.["Informatică"];
    
    if (!skillTree) return [];
    
    return Object.entries(skillTree).map(([key, value]: [string, any]) => ({
      id: key,
      title: value.titlu,
      subchapters: value.subcapitole || [],
    }));
  }, [getCurriculumData]);

  // Handle course selection
  const handleCourseClick = (courseId: string) => {
    setViewMode("loading"); // Show loading screen first
    navigate({ 
      to: "/lesson", 
      search: { subject: courseId, chapter: null } 
    });
  };

  // Handle chapter click
  const handleChapterClick = (chapterId: string) => {
    setViewMode("lessons");
    navigate({ 
      to: "/lesson", 
      search: { subject: subject, chapter: chapterId } 
    });
  };

  // Available courses
  const courses = [
    {
      id: "matematica",
      title: "📐 Mathematics",
      emoji: "📐",
      description: "Natural numbers, fractions, geometry and more",
      color: "from-blue-500 to-cyan-500",
      progress: 30,
    },
    {
      id: "fizica",
      title: "⚛️ Physics",
      emoji: "⚛️",
      description: "Basic concepts, mechanical, thermal, electrical and optical phenomena",
      color: "from-purple-500 to-pink-500",
      progress: 70,
    },
    {
      id: "geometrie",
      title: "📏 Geometry",
      emoji: "📏",
      description: "Points, lines, angles, geometric figures and theorems",
      color: "from-green-500 to-emerald-500",
      progress: 0,
    },
    {
      id: "informatica",
      title: "💻 Computer Science",
      emoji: "💻",
      description: "Programming, algorithms, data structures and more",
      color: "from-orange-500 to-red-500",
      progress: 0,
    },
  ];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
      {/* Loading Screen */}
      {viewMode === "loading" && subject && (
        <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-8 animate-fade-in">
          <div className="text-8xl animate-bounce">
            {courses.find(c => c.id === subject)?.emoji || "📚"}
          </div>
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold retro">
              Loading {getSubjectTitle(subject)}
            </h2>
            <p className="text-xl text-muted-foreground">
              Preparing {curriculumChapters.length} chapters for you...
            </p>
            <div className="flex gap-2 justify-center mt-6">
              <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
          <Card className="max-w-2xl w-full">
            <CardHeader>
              <CardTitle className="text-center">Course Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary">
                    {curriculumChapters.length}
                  </div>
                  <div className="text-sm text-muted-foreground">Chapters</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">
                    {curriculumChapters.reduce((sum, ch) => sum + ch.subchapters.length, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Topics</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">
                    {courses.find(c => c.id === subject)?.progress || 0}%
                  </div>
                  <div className="text-sm text-muted-foreground">Complete</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {viewMode !== "loading" && (
        <>
          <div className="text-center space-y-2 mb-10">
            <h1 className="text-5xl md:text-6xl font-bold retro">
              {viewMode === "courses" ? "📚 Courses" : subject ? getSubjectTitle(subject) : "📚 Courses"}
            </h1>
            <p className="text-lg text-muted-foreground">
              {viewMode === "courses" 
                ? "Choose a course to start learning" 
                : viewMode === "chapters"
                ? "Choose a Chapter to Explore" 
                : "Select a lesson to start learning"}
            </p>
          </div>
        </>
      )}

      {viewMode !== "loading" && (
        <>
          {/* Back buttons */}
          {viewMode === "chapters" && (
            <Button 
              onClick={() => {
                setViewMode("courses");
                navigate({ to: "/lesson", search: { subject: null, chapter: null } });
              }} 
              variant="outline" 
              className="mb-6"
            >
              ← Back to Courses
            </Button>
          )}
          {viewMode === "lessons" && (
            <Button 
              onClick={() => {
                setViewMode("chapters");
                navigate({ to: "/lesson", search: { subject: subject, chapter: null } });
              }} 
              variant="outline" 
              className="mb-6"
            >
              ← Back to Chapters
            </Button>
          )}
        </>
      )}

      {viewMode !== "loading" && (
        <>
          {/* Course Selection View */}
          {viewMode === "courses" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {courses.map((course) => (
                <Card 
                  key={course.id}
                  className="cursor-pointer hover-retro-lift border-4 border-primary/20 hover:border-primary bg-card h-full transition-colors duration-200"
                  onClick={() => handleCourseClick(course.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="text-6xl hover-pixel-glow transition-transform hover:scale-110 duration-200">
                        {course.emoji}
                      </div>
                      <CardTitle className="text-xl leading-tight retro">
                        {course.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 pb-6">
                    <p className="text-sm text-muted-foreground text-center">
                      {course.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Chapters Grid View */}
          {viewMode === "chapters" && subject && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {curriculumChapters.map((chapter, index) => (
                <Card 
                  key={chapter.id}
                  className="cursor-pointer hover-retro-lift border-4 border-primary/20 hover:border-primary bg-card h-full transition-colors duration-200"
                  onClick={() => handleChapterClick(chapter.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-4">
                      <div className="text-5xl shrink-0 hover-pixel-glow transition-transform hover:scale-110 duration-200">
                        📚
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1 retro">
                          Chapter {index + 1}
                        </div>
                        <CardTitle className="text-base leading-tight line-clamp-2">
                          {chapter.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 pb-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="text-lg">📖</span>
                      <span>{chapter.subchapters.length} topics</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Lesson Selection View */}
          {viewMode === "lessons" && (
            <>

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
                {lessons.map((lesson: Lesson) => (
                  <SelectItem key={lesson.title} value={lesson.title}>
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
                  {/* Randare Markdown cu suport pentru Matematică */}
                  <Streamdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                  >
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
                                  {/* Randare Markdown cu suport pentru Matematică */}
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
            {/* Butonul de Boss Battle dinamic */}
            <Button
              variant="destructive"
              className="px-16 py-8 text-2xl font-bold retro animate-pulse"
              onClick={() => navigate({ to: `/boss-battle/${subject}` })}
            >
              🔥 BOSS BATTLE 🔥
            </Button>
          </CardContent>
        </Card>
      )}
            </>
          )}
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
      subject: (search["subject"] as string) || null,
      chapter: (search["chapter"] as string) || null,
    };
  },
});
