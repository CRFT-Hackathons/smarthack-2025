'use client';
import { createFileRoute } from "@tanstack/react-router";
import { Leaderboard, type LeaderboardPlayer } from "~/components/ui/8bit/leaderboard";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/8bit/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/8bit/tabs";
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

// Mock data for weekly leaderboard
const weeklyPlayers: LeaderboardPlayer[] = [
  {
    id: "4",
    name: "elpepe777",
    score: 2980,
    isCurrentPlayer: true,
    avatarFallback: "EP",
  },
  {
    id: "1",
    name: "DragonSlayer",
    score: 2750,
    avatarFallback: "DS",
  },
  {
    id: "6",
    name: "BrainPower",
    score: 2340,
    avatarFallback: "BP",
  },
  {
    id: "2",
    name: "MathWizard",
    score: 2100,
    avatarFallback: "MW",
  },
  {
    id: "8",
    name: "GeometryPro",
    score: 1890,
    avatarFallback: "GP",
  },
];

// Mock data for monthly leaderboard
const monthlyPlayers: LeaderboardPlayer[] = [
  {
    id: "2",
    name: "MathWizard",
    score: 8650,
    avatarFallback: "MW",
  },
  {
    id: "4",
    name: "elpepe777",
    score: 7980,
    isCurrentPlayer: true,
    avatarFallback: "EP",
  },
  {
    id: "1",
    name: "DragonSlayer",
    score: 7420,
    avatarFallback: "DS",
  },
  {
    id: "5",
    name: "QuizKing",
    score: 6890,
    avatarFallback: "QK",
  },
  {
    id: "7",
    name: "SmartStudent",
    score: 6340,
    avatarFallback: "SS",
  },
];

function LeaderboardPage() {
  const currentPlayer = mockPlayers.find((p) => p.isCurrentPlayer);
  const currentRank = mockPlayers.findIndex((p) => p.isCurrentPlayer) + 1;

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold mb-4 retro">🏆 Leaderboard 🏆</h1>
        <p className="text-muted-foreground retro text-lg">
          Top players in the community
        </p>
      </div>

      {/* Player Stats Card */}
      <Card className=" border-2 border-primary/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">📊</span> Your Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-primary/10 rounded-lg">
              <div className="text-3xl font-bold text-primary">#{currentRank}</div>
              <div className="text-sm text-muted-foreground mt-1">Global Rank</div>
            </div>
            <div className="text-center p-4 bg-secondary rounded-lg">
              <div className="text-3xl font-bold">{currentPlayer?.score.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground mt-1">Total XP</div>
            </div>
            <div className="text-center p-4 bg-secondary rounded-lg">
              <div className="text-3xl font-bold">47</div>
              <div className="text-sm text-muted-foreground mt-1">Lessons Completed</div>
            </div>
            <div className="text-center p-4 bg-secondary rounded-lg">
              <div className="text-3xl font-bold">23</div>
              <div className="text-sm text-muted-foreground mt-1">Battle Wins</div>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="mt-8">  </div>  

      {/* Leaderboard Tabs */}
      <Tabs defaultValue="all-time" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="all-time">🌟 All Time</TabsTrigger>
          <TabsTrigger value="monthly">📅 This Month</TabsTrigger>
          <TabsTrigger value="weekly">⚡ This Week</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all-time">
          <Leaderboard
            players={mockPlayers}
            maxPlayers={15}
            showRank={true}
            showAvatar={true}
            currentPlayerId="4"
            title=""
          />
        </TabsContent>
        
        <TabsContent value="monthly">
          <Leaderboard
            players={monthlyPlayers}
            maxPlayers={10}
            showRank={true}
            showAvatar={true}
            currentPlayerId="4"
            title=""
          />
        </TabsContent>
        
        <TabsContent value="weekly">
          <Leaderboard
            players={weeklyPlayers}
            maxPlayers={10}
            showRank={true}
            showAvatar={true}
            currentPlayerId="4"
            title=""
          />
        </TabsContent>
      </Tabs>

      <div className="mt-8 text-center space-y-2">
        <p className="text-sm text-muted-foreground retro">
          🔄 Leaderboard updates in real-time
        </p>
        <p className="text-xs text-muted-foreground">
          Earn XP by completing lessons, practicing, and winning battles!
        </p>
      </div>
    </div>
  );
}

