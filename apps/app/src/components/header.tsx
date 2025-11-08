"use client";

import PixelarticonsChevronDown from "~icons/pixelarticons/chevron-down";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export default function Header() {
  const [notificationCount] = useState(3);

  return (
    <header className="border-b border-primary/30 bg-card sticky top-0 z-50 backdrop-blur-md">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Nav */}
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 border-2 flex items-center justify-center font-bold text-xl"
                style={{
                  borderColor: "var(--primary)",
                  color: "var(--primary)",
                }}
              >
                ⚔️
              </div>
              <span className="text-sm font-bold">boot.dev</span>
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
              <a href="#" className="hover:text-primary transition-colors">
                Arena
              </a>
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

          {/* Right Side Stats */}
          <div className="flex items-center gap-6">
            {/* XP Bar */}
            <div className="hidden lg:flex items-center gap-3 text-sm">
              <div className="flex flex-col gap-1">
                <div className="w-24 h-2 bg-muted border border-primary/30 overflow-hidden">
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `100%`,
                      backgroundColor: "var(--primary)",
                    }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">
                  100% to Level 1
                </span>
              </div>
            </div>

            {/* Coins */}
            <button
              className="flex items-center gap-2 px-3 py-2 border hover:border-primary/60 transition-colors"
              style={{ borderColor: "var(--primary)" }}
            >
              💰
              <span className="font-semibold text-sm">1234</span>
            </button>

            {/* Notifications */}
            <button
              className="relative p-2 hover:bg-muted/50 border transition-colors"
              style={{ borderColor: "var(--border)" }}
            >
              🔔
              {notificationCount > 0 && (
                <div
                  className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"
                  style={{ backgroundColor: "var(--destructive)" }}
                />
              )}
            </button>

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
