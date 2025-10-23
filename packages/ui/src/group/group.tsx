import { mergeProps, useRender } from "@base-ui-components/react";
import type React from "react";

import { Separator } from "..";
import { cn } from "../cn";

export namespace GroupRoot {
  export interface Props {
    className?: string;
    children: React.ReactNode;
  }
}
export function GroupRoot({ className, children, ...props }: GroupRoot.Props) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: lgtm
    <div
      data-slot="group"
      className={cn(
        "flex w-fit [--clip-end:-1rem] [--clip-start:-1rem] *:pointer-coarse:after:min-w-auto",
        className,
      )}
      role="group"
      {...props}
    >
      {children}
    </div>
  );
}

export namespace GroupItem {
  export interface Props extends useRender.ComponentProps<"div"> {}
}
export function GroupItem({ className, render, ...props }: GroupItem.Props) {
  const defaultProps = {
    className: cn(
      "not-first:before:-start-0.5 not-last:before:-end-0.5 not-first:rounded-s-none not-last:rounded-e-none border-x-0 not-first:before:rounded-s-none not-last:before:rounded-e-none first:border-s last:border-e focus-visible:z-10 has-focus-visible:z-10 before:[clip-path:inset(-1rem_var(--clip-end)_-1rem_var(--clip-start))] not-first:before:[--clip-start:2px] not-last:before:[--clip-end:2px] not-last:has-[+[data-slot=separator]]:before:[--clip-end:1.5px] [[data-slot=separator]+&]:before:[--clip-start:1.5px]",
      className,
    ),
  };
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps(defaultProps, props),
  });
}

export namespace GroupSeparator {
  export interface Props extends Separator.Props {}
}
export function GroupSeparator({ className, ...props }: GroupSeparator.Props) {
  return (
    <Separator
      orientation="vertical"
      className={cn(
        "[[data-slot=input-control]:focus-within+&,[data-slot=field-control]:focus-within+&,[data-slot=select-trigger]:focus-visible+*+&]:-translate-x-px relative z-20 has-[+[data-slot=input-control]:focus-within,+[data-slot=field-control]:focus-within,+[data-slot=select-trigger]:focus-visible+*]:translate-x-px has-[+[data-slot=input-control]:focus-within,+[data-slot=field-control]:focus-within,+[data-slot=select-trigger]:focus-visible+*]:bg-ring [[data-slot=input-control]:focus-within+&,[data-slot=field-control]:focus-within+&,[data-slot=select-trigger]:focus-visible+*+&]:bg-ring",
        className,
      )}
      {...props}
    />
  );
}
