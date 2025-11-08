"use client";

import PixelarticonsChevronDown from "~icons/pixelarticons/chevron-down";
import PixelarticonsNotification from "~icons/pixelarticons/notification";
import PixelarticonsCoin from "~icons/pixelarticons/coin";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ThemeSelector } from "./theme-toggle";
import { Progress } from "./ui/8bit/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/8bit/tooltip";
import { Button } from "./ui/8bit/button";

export default function Header() {
  const [notificationCount] = useState(3);
  const xpProgress = 57;

  return (
    <header className="border-b border-primary/30 bg-card sticky top-0 z-50 backdrop-blur-md">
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
              <a href="#" className="hover:text-primary transition-colors">
                Courses
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Training
              </a>
              <Link to="/arena" className="hover:text-primary transition-colors">
                Arena
              </Link>
              <a href="#" className="hover:text-primary transition-colors">
                Guilds
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Leaderboard
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-3 text-sm">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex flex-col gap-1 cursor-help">
                      <Progress value={xpProgress} className="h-2 w-24" />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <span className="text-xs">{xpProgress}% to Level 1</span>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <Button variant="outline">
              <PixelarticonsCoin className="size-6" />
              <span className="font-semibold text-sm">1234</span>
            </Button>

            <Button variant="outline" size="icon" className="relative p-6">
              <PixelarticonsNotification className="size-6" />
              {notificationCount > 0 && (
                <div
                  className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"
                  style={{ backgroundColor: "var(--destructive)" }}
                />
              )}
            </Button>

            <ThemeSelector />

            {/* User Avatar */}
            <Link
              to="/profile"
              className="flex items-center gap-2 px-3 py-2 border hover:border-primary/60 transition-colors"
              style={{ borderColor: "var(--primary)" }}
            >
              <div
                className="w-8 h-8 border-2 flex items-center justify-center text-sm font-bold"
                style={{
                  borderColor: "var(--primary)",
                  backgroundColor: "var(--card)",
                  color: "var(--primary)",
                }}
              >
                L1
              </div>
              <PixelarticonsChevronDown className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
