import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/8bit/card";
import { Button } from "~/components/ui/8bit/button";
import "~/components/ui/8bit/styles/retro.css";

export const Route = createFileRoute("/arena/")({
  component: ArenaPage,
});

function ArenaPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      <div className="max-w-7xl w-full">
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 retro">
          ⚔️ Battle Arena ⚔️
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Battle Royale Card */}
          <Card className="">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-3xl md:text-4xl mb-2">
                🏆 Battle Royale
              </CardTitle>
              <CardDescription className="text-lg">
                10 Players Enter. Only One Survives!
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
<<<<<<< HEAD
              <div 
                className="aspect-video border-4 border-foreground rounded-lg flex items-center justify-center"
                style={{
                  backgroundImage: "url('/ffaq.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat"
                }}
              >
                <div className="text-center">
                  <p className="text-xl font-bold text-white" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.9)" }}>
                    Last One Standing Wins
                  </p>
=======
              <div className="aspect-video bg-linear-to-br from-red-500/20 to-orange-500/20 border-4 border-foreground rounded-lg flex items-center justify-center">
                <div
                  className="aspect-video bg-linear-to-br from-blue-500/20 to-purple-500/20 border-4 border-foreground rounded-lg flex items-center justify-center"
                  style={{
                    backgroundImage: "url('/ffaq.jpg')",
                    width: "100%",
                    height: "100%",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.9)",
                  }}
                >
                  <p className="text-xl font-bold">Last One Standing Wins</p>
>>>>>>> fdf189d5747a1c47c3a81a9369150d93d2a35406
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">👥</span>
                  <span className="font-semibold">10 Players</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">❓</span>
                  <span className="font-semibold">10 Questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  <span className="font-semibold">
                    25 Damage per Wrong Answer
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⏱️</span>
                  <span className="font-semibold">Elimination Mode</span>
                </div>
              </div>
            </CardContent>

            <CardFooter>
              <Link to="/battle-royale" className="w-full">
                <Button
                  className="w-full text-xl py-6 relative text-white bg-cover bg-center hover:scale-105 transition-transform"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/fireplace2.jpg')",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.9)",
                  }}
                >
                  Join Battle Royale
                </Button>
              </Link>
            </CardFooter>
          </Card>

          {/* Quick Battle Card */}
          <Card className="">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-3xl md:text-4xl mb-2">
                ⚔️ Quick Battle
              </CardTitle>
              <CardDescription className="text-lg">
                Face Off Against a Single Opponent
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
<<<<<<< HEAD
              <div 
                className="aspect-video border-4 border-foreground rounded-lg flex items-center justify-center"
                style={{
                  backgroundImage: "url('/battleimagequick.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat"
=======
              <div
                className="aspect-video bg-linear-to-br from-blue-500/20 to-purple-500/20 border-4 border-foreground rounded-lg flex items-center justify-center"
                style={{
                  backgroundImage: "url('/battleimagequick.jpg')",
                  width: "100%",
                  height: "100%",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  textShadow: "2px 2px 4px rgba(0,0,0,0.9)",
>>>>>>> fdf189d5747a1c47c3a81a9369150d93d2a35406
                }}
              >
                <div className="text-center">
                  <p className="text-xl font-bold text-white" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.9)" }}>
                    1v1 Quiz Duel
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">👤</span>
                  <span className="font-semibold">You vs Bot</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">❓</span>
                  <span className="font-semibold">5 Questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  <span className="font-semibold">
                    34 Damage per Wrong Answer
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⏱️</span>
                  <span className="font-semibold">First to 0 HP Loses</span>
                </div>
              </div>
            </CardContent>

            <CardFooter>
              <Link to="/quick-battle" className="w-full">
                <Button
                  className="w-full text-xl py-6 relative text-white bg-cover bg-center hover:scale-105 transition-transform"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/mossy.jpeg')",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.9)",
                  }}
                >
                  Start Quick Battle
                </Button>
              </Link>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground retro">
            Choose your battle mode and prove your knowledge!
          </p>
        </div>
      </div>
    </div>
  );
}
