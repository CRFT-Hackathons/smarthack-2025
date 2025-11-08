"use client";

import { cn } from "~/lib/utils";
import { Card, CardContent } from "~/components/ui/8bit/card";
import PixelarticonsUser from "~icons/pixelarticons/user";

export interface WelcomeBannerProps {
  username?: string;
  className?: string;
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function WelcomeBanner({
  username = "elpepe777",
  className,
}: WelcomeBannerProps) {
  const greeting = getGreeting();

  return (
    <div>
      <h1 className="text-md font-bold mb-1">
        Ah {username}! You're back! Ready to write some code?
      </h1>
      <p className="text-xs text-muted-foreground">
        {greeting}! Let's continue your coding journey.
      </p>
    </div>
  );
}

export default WelcomeBanner;
