import { cn } from "~/lib/utils";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "~/components/ui/8bit/alert";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "~/components/ui/8bit/avatar";

export interface DialogueProps extends React.ComponentProps<"div"> {
  avatarSrc?: string;
  avatarFallback?: string;
  title?: string;
  description?: React.ReactNode;
  player?: boolean;
}

export default function Dialogue({
  className,
  avatarSrc,
  avatarFallback,
  title,
  description,
  player = true,
  ...props
}: DialogueProps) {
  return (
    <div
      className={cn("flex gap-3", !player && "ml-auto", className)}
      {...props}
    >
      {player && (
        <Avatar variant="retro" className="size-16 shrink-0">
          <AvatarImage src={avatarSrc} alt={avatarFallback} />
          <AvatarFallback>{avatarFallback}</AvatarFallback>
        </Avatar>
      )}

      <Alert className={cn(!player && "text-right flex-1 justify-end")}>
        <AlertTitle className="text-lg font-black">{title}</AlertTitle>
        <AlertDescription className={cn(!player && "text-right justify-end")}>
          {description}
        </AlertDescription>
      </Alert>

      {!player && (
        <Avatar variant="retro" className="size-16 shrink-0">
          <AvatarImage src={avatarSrc} alt={avatarFallback} />
          <AvatarFallback>{avatarFallback}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
