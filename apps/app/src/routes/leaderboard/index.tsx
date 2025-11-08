'use client';
import { createFileRoute } from "@tanstack/react-router";
import { Leaderboard, type LeaderboardPlayer } from "~/components/ui/8bit/leaderboard";
import "~/components/ui/8bit/styles/retro.css";

export const Route = createFileRoute("/leaderboard/")({
  component: LeaderboardPage,
});

// Mock data for leaderboard - replace with actual API call later
const mockPlayers: LeaderboardPlayer[] = [
  {
    id: "1",
    name: "DragonSlayer",
    score: 15420,
    avatarFallback: "DS",
  },
  {
    id: "2",
    name: "MathWizard",
    score: 14890,
    avatarFallback: "MW",
  },
  {
    id: "3",
    name: "CodeMaster",
    score: 13750,
    avatarFallback: "CM",
  },
  {
    id: "4",
    name: "elpepe777",
    score: 12980,
    isCurrentPlayer: true,
    avatarFallback: "EP",
  },
  {
    id: "5",
    name: "QuizKing",
    score: 11560,
    avatarFallback: "QK",
  },
  {
    id: "6",
    name: "BrainPower",
    score: 10890,
    avatarFallback: "BP",
  },
  {
    id: "7",
    name: "SmartStudent",
    score: 9870,
    avatarFallback: "SS",
  },
  {
    id: "8",
    name: "GeometryPro",
    score: 8950,
    avatarFallback: "GP",
  },
  {
    id: "9",
    name: "AlgebraAce",
    score: 7820,
    avatarFallback: "AA",
  },
  {
    id: "10",
    name: "NumberNinja",
    score: 6740,
    avatarFallback: "NN",
  },
  {
    id: "11",
    name: "CalcWizard",
    score: 5690,
    avatarFallback: "CW",
  },
  {
    id: "12",
    name: "StudyBuddy",
    score: 4820,
    avatarFallback: "SB",
  },
  {
    id: "13",
    name: "TestChamp",
    score: 3910,
    avatarFallback: "TC",
  },
  {
    id: "14",
    name: "LearnHero",
    score: 2850,
    avatarFallback: "LH",
  },
  {
    id: "15",
    name: "QuizNovice",
    score: 1920,
    avatarFallback: "QN",
  },
];

function LeaderboardPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 retro">🏆 Leaderboard 🏆</h1>
        <p className="text-muted-foreground retro text-sm">
          Cei mai buni jucători din toate timpurile
        </p>
      </div>

      <Leaderboard
        players={mockPlayers}
        maxPlayers={15}
        showRank={true}
        showAvatar={true}
        currentPlayerId="4"
        title=""
      />

      <div className="mt-8 text-center">
        <p className="text-xs text-muted-foreground retro">
          Clasamentul se actualizează în timp real
        </p>
      </div>
    </div>
  );
}

