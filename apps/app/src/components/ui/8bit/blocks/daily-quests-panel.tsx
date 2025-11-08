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
import PixelarticonsCheck from "~icons/pixelarticons/check";
// import PixelarticonsFire from "~icons/pixelarticons/fire";
import PixelarticonsMoodHappy from "~icons/pixelarticons/mood-happy";

export interface DailyQuest {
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
}

export interface DailyQuestsPanelProps {
  quests: DailyQuest[];
  streak?: number;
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

function QuestItem({ quest }: { quest: DailyQuest }) {
  const progressPercentage = (quest.progress / quest.total) * 100;
  const isCompleted = quest.completed || quest.progress >= quest.total;

  return (
    <div className="space-y-3 py-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-1">
          <h3 className="font-semibold text-sm leading-tight">{quest.title}</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {quest.description}
          </p>
        </div>
        {isCompleted && (
          <Badge variant="secondary" className="text-xs shrink-0">
            <PixelarticonsCheck className="size-4" />
          </Badge>
        )}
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

      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <PixelarticonsCoin className="size-4 text-yellow-500" />
            <span className="text-xs font-semibold">+{quest.reward.coins}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <PixelarticonsTrophy className="size-4 text-blue-500" />
            <span className="text-xs font-semibold">+{quest.reward.xp} XP</span>
          </div>
        </div>

        {!isCompleted && (
          <Button size="sm" className="h-7 text-xs px-3">
            Start
          </Button>
        )}
      </div>
    </div>
  );
}

export function DailyQuestsPanel({
  quests,
  streak = 0,
  className,
}: DailyQuestsPanelProps) {
  const [timeUntilReset, setTimeUntilReset] = React.useState(
    getTimeUntilReset()
  );
  const completedCount = quests.filter(
    (q) => q.completed || q.progress >= q.total
  ).length;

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
            <span>Daily Quests</span>
            <Badge variant="outline" className="text-xs">
              {completedCount}/{quests.length}
            </Badge>
          </div>
        </CardTitle>
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            {/* <PixelarticonsFire className="size-5 text-orange-500" /> */}
            <PixelarticonsMoodHappy className="size-5 text-orange-500" />
            <span className="text-md font-semibold">{streak} Day Streak</span>
          </div>
          <Badge variant="outline" className="text-xs text-center">
            Resets in <br /> {timeUntilReset}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0 -mt-8">
        <div className="divide-y divide-border">
          {quests.map((quest) => (
            <div key={quest.id} className="px-6 first:pt-0">
              <QuestItem quest={quest} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default DailyQuestsPanel;
