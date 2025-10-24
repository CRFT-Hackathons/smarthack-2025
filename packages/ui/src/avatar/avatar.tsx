import { Avatar } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace AvatarRoot {
  export interface Props extends Avatar.Root.Props {}
}
export function AvatarRoot({ className, ...props }: AvatarRoot.Props) {
  return (
    <Avatar.Root
      data-slot="avatar"
      className={cn(
        "inline-flex size-8 shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-primary align-middle font-medium text-xs",
        className,
      )}
      {...props}
    />
  );
}

export namespace AvatarImage {
  export interface Props extends Avatar.Image.Props {}
}
export function AvatarImage({ className, ...props }: AvatarImage.Props) {
  return (
    <Avatar.Image
      data-slot="avatar-image"
      className={cn("size-full object-cover", className)}
      {...props}
    />
  );
}

export namespace AvatarFallback {
  export interface Props extends Avatar.Fallback.Props {}
}
export function AvatarFallback({ className, ...props }: AvatarFallback.Props) {
  return (
    <Avatar.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-primary",
        className,
      )}
      {...props}
    />
  );
}
