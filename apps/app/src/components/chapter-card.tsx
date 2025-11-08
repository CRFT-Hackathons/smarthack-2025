import PixelarticonsReload from "~icons/pixelarticons/reload";
import PixelarticonsCircle from "~icons/pixelarticons/circle";
import { Card, CardContent } from "~/components/ui/8bit/card";
import { Progress } from "~/components/ui/8bit/progress";
import { Button } from "~/components/ui/8bit/button";

interface ChapterCardProps {
  chapterNumber: number;
  title: string;
  completed: number;
  total: number;
  status: "completed" | "in-progress" | "locked";
}

const ChapterCard = ({
  chapterNumber,
  title,
  completed,
  total,
  status,
}: ChapterCardProps) => {
  const progress = (completed / total) * 100;

  const getStatusColor = () => {
    switch (status) {
      case "completed":
        return "bg-success";
      case "in-progress":
        return "bg-primary";
      case "locked":
        return "bg-muted";
      default:
        return "bg-muted";
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "completed":
        return "text-success";
      case "in-progress":
        return "text-primary";
      case "locked":
        return "text-muted-foreground";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card
      className={`border-border hover:border-primary/50 transition-all cursor-pointer group ${
        status === "locked"
          ? "opacity-60"
          : "hover:shadow-lg hover:shadow-primary/20"
      }`}
    >
      <CardContent className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <PixelarticonsCircle
                className={`h-3 w-3 ${getStatusColor()} rounded-full`}
              />
              <span className="text-xs font-medium text-muted-foreground">
                Chapter {chapterNumber}
              </span>
            </div>
            <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
              {title}
            </h4>
          </div>

          {status !== "locked" && (
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <PixelarticonsReload className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-medium ${getStatusText()}`}>
              {completed} / {total}
            </span>
            <span className="text-muted-foreground">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>
      </CardContent>
    </Card>
  );
};

export default ChapterCard;
