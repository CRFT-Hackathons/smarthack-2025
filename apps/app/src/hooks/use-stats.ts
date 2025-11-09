// ~/hooks/use-stats.ts
"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "~/components/ui/8bit/toast";

// Cheia unică pentru stocarea în localStorage
const STATS_KEY = "userGlobalStats";

// 1. Definirea structurii întrebării (luată din quiz-ul tău)
export interface MistakenQuestion {
  question: string;
  possibleAnswers: { id: number; text: string }[];
  correctAnswer: number; // ID-ul răspunsului corect
}

interface UserStats {
  practiceSessions: number;
  battlesHad: number;
  lessonsCompleted: number;
  // Stochează un array de obiecte Question
  mistakenQuestions: MistakenQuestion[];
}

// 2. Definirea stării inițiale
const defaultStats: UserStats = {
  practiceSessions: 0,
  battlesHad: 0,
  lessonsCompleted: 0,
  mistakenQuestions: [],
};

// 3. Crearea hook-ului
export function useStats() {
  const [stats, setStats] = useState<UserStats>(() => {
    // 3a. Încearcă să încarce starea din localStorage
    try {
      if (typeof window !== "undefined") {
        const storedData = window.localStorage.getItem(STATS_KEY);
        if (storedData) {
          return JSON.parse(storedData) as UserStats;
        }
      }
    } catch (e) {
      console.error("Failed to parse stats from localStorage", e);
    }
    return defaultStats;
  });

  // 3b. Salvează automat în localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    }
  }, [stats]);

  // --- Funcțiile de Modificare ---

  const incrementPracticeSessions = useCallback(() => {
    setStats((prev) => ({
      ...prev,
      practiceSessions: prev.practiceSessions + 1,
    }));
  }, []);

  const incrementBattlesHad = useCallback(() => {
    setStats((prev) => ({
      ...prev,
      battlesHad: prev.battlesHad + 1,
    }));
  }, []);

  const incrementLessonsCompleted = useCallback(() => {
    setStats((prev) => ({
      ...prev,
      lessonsCompleted: prev.lessonsCompleted + 1,
    }));
  }, []);

  const addMistakenQuestion = useCallback((question: MistakenQuestion) => {
    setStats((prev) => {
      // Previne adăugarea aceleiași întrebări de mai multe ori
      const alreadyExists = prev.mistakenQuestions.some(
        (q) => q.question === question.question
      );
      if (alreadyExists) {
        return prev;
      }

      return {
        ...prev,
        mistakenQuestions: [...prev.mistakenQuestions, question],
      };
    });
  }, []);

  // --- FUNCȚIA NOUĂ ---
  /**
   * Elimină o întrebare din lista de greșeli, pe baza textului întrebării.
   */
  const removeMistakenQuestion = useCallback((questionText: string) => {
    setStats((prev) => ({
      ...prev,
      mistakenQuestions: prev.mistakenQuestions.filter(
        (q) => q.question !== questionText
      ),
    }));
    toast.success(
      "Corect! Întrebarea a fost eliminată din lista de revizuire."
    );
  }, []);
  // --- SFÂRȘIT FUNCȚIE NOUĂ ---

  const resetMistakenQuestions = useCallback(() => {
    setStats((prev) => ({
      ...prev,
      mistakenQuestions: [],
    }));
    toast.success("Lista de întrebări greșite a fost resetată!");
  }, []);

  const resetStats = useCallback(() => {
    setStats(defaultStats);
    toast.success("Statisticile au fost resetate!");
  }, []);

  // 4. Returnează starea și funcțiile
  return {
    stats,
    incrementPracticeSessions,
    incrementBattlesHad,
    incrementLessonsCompleted,
    addMistakenQuestion,
    removeMistakenQuestion, // <-- Exportă noua funcție
    resetStats,
    resetMistakenQuestions,
  };
}
