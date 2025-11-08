"use client";

import * as React from "react";
import { cn } from "~/lib/utils";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "~/components/ui/8bit/card";
import { Badge } from "~/components/ui/8bit/badge";
import { Progress } from "~/components/ui/8bit/progress";
import { Button } from "~/components/ui/8bit/button";
import PixelarticonsCoin from "~icons/pixelarticons/coin";
import PixelarticonsTrophy from "~icons/pixelarticons/trophy";
import PixelarticonsCalendar from "~icons/pixelarticons/calendar";

export interface DailyQuestProps {
  quest: {
    id: string;
    title: string;
    description: string;
    progress: number;
    total: number;
    reward: {
      coins: number;
      xp: number;
    };
    completed?: boolean;
  };
  className?: string;
}

function getTimeUntilReset() {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  const diff = tomorrow.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return `${hours}h ${minutes}m`;
}

export function DailyQuest({ quest, className }: DailyQuestProps) {
  const [timeUntilReset, setTimeUntilReset] = React.useState(
    getTimeUntilReset()
  );
  const progressPercentage = (quest.progress / quest.total) * 100;
  const isCompleted = quest.completed || quest.progress >= quest.total;

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTimeUntilReset(getTimeUntilReset());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-base">
          <div className="flex items-center gap-2">
            <PixelarticonsCalendar className="size-5" />
            <span>Daily Quest</span>
          </div>
          <Badge variant="outline" className="text-xs">
            Resets in {timeUntilReset}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">{quest.title}</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {quest.description}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">
              {quest.progress}/{quest.total}
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <PixelarticonsCoin className="size-4 text-yellow-500" />
              <span className="text-xs font-semibold">
                +{quest.reward.coins}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <PixelarticonsTrophy className="size-4 text-blue-500" />
              <span className="text-xs font-semibold">
                +{quest.reward.xp} XP
              </span>
            </div>
          </div>

          {isCompleted ? (
            <Badge variant="secondary" className="text-xs">
              COMPLETED
            </Badge>
          ) : (
            <Button size="sm" className="h-8 text-xs px-3">
              Start Quest
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default DailyQuest;
