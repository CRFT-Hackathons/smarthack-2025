"use client";

import PixelarticonsAvatar from "~icons/pixelarticons/avatar";
import PixelarticonsCoin from "~icons/pixelarticons/coin";
import { Link } from "@tanstack/react-router";
import { ThemeSelector } from "./theme-toggle";
import { Progress } from "./ui/8bit/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/8bit/tooltip";
import { Button } from "./ui/8bit/button";
import { useCoins } from "~/hooks/use-coins";

export default function Header() {
  const xpProgress = 57;
  const { coins } = useCoins();

  return (
    <header className="border-b border-primary/30 bg-card/80 sticky top-0 z-50 backdrop-blur-md">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 border-2 flex items-center justify-center font-bold text-xl">
                <img src="/logo.svg" alt="CRFT" className="w-full h-full" />
              </div>
              <span className="text-sm font-bold">CRFT</span>
            </div>

            <nav className="hidden md:flex gap-8 text-sm">
              <Link to="/" className="hover:text-primary transition-colors">
                Dashboard
              </Link>
              <a
                href="/lesson"
                className="hover:text-primary transition-colors"
              >
                Courses
              </a>
              <Link
                to="/practice"
                className="hover:text-primary transition-colors"
              >
                Practice
              </Link>
              <Link
                to="/arena"
                className="hover:text-primary transition-colors"
              >
                Arena
              </Link>
              {/* <a href="#" className="hover:text-primary transition-colors">
                Guilds
              </a> */}
              <Link
                to="/leaderboard"
                className="hover:text-primary transition-colors"
              >
                Leaderboard
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-3 text-sm">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex flex-col gap-1 text-center">
                      <span className="pb-1 font-semibold">Level 17</span>
                      <Progress value={xpProgress} className="h-2 w-24" />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <span className="text-xs">{xpProgress}% to Level 17</span>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <Link to="/shop">
              <Button
                variant="outline"
                className="hover:bg-yellow-500/10 transition-colors"
              >
                <PixelarticonsCoin className="size-6 text-yellow-500" />
                <span className="font-semibold text-sm">
                  {coins.toLocaleString()}
                </span>
              </Button>
            </Link>

            {/* <Button variant="outline" size="icon" className="relative p-6">
              <PixelarticonsNotification className="size-6" />
              {notificationCount > 0 && (
                <div
                  className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"
                  style={{ backgroundColor: "var(--destructive)" }}
                />
              )}
            </Button> */}

            {/* <ThemeToggle /> */}

            <ThemeSelector />

            <Link to="/profile">
              <Button
                variant="outline"
                className="py-4 flex items-center gap-2"
              >
                <PixelarticonsAvatar className="size-6" />
                <span className="font-semibold text-sm">elpepe777</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
