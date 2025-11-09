import { Slot } from "radix-ui";
import React from "react";
import { cn } from "../cn";

type TimelineContextValue = {
  activeStep: number;
  setActiveStep: (step: number) => void;
};

const TimelineContext = React.createContext<TimelineContextValue | undefined>(undefined);

function useTimeline() {
  const context = React.useContext(TimelineContext);
  if (!context) {
    throw new Error("useTimeline must be used within a Timeline");
  }
  return context;
}

export namespace TimelineRoot {
  export interface Props extends React.HTMLAttributes<HTMLDivElement> {
    defaultValue?: number;
    value?: number;
    onValueChange?: (value: number) => void;
    orientation?: "horizontal" | "vertical";
  }
}
export function TimelineRoot({
  defaultValue = 1,
  value,
  onValueChange,
  orientation = "vertical",
  className,
  ...props
}: TimelineRoot.Props) {
  const [activeStep, setInternalStep] = React.useState(defaultValue);

  const setActiveStep = React.useCallback(
    (step: number) => {
      if (value === undefined) {
        setInternalStep(step);
      }
      onValueChange?.(step);
    },
    [value, onValueChange],
  );

  const currentStep = value ?? activeStep;

  return (
    <TimelineContext.Provider value={{ activeStep: currentStep, setActiveStep }}>
      <div
        data-slot="timeline"
        className={cn(
          "group/timeline flex data-[orientation=horizontal]:w-full data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col",
          className,
        )}
        data-orientation={orientation}
        {...props}
      />
    </TimelineContext.Provider>
  );
}

// TimelineContent
export namespace TimelineContent {
  export interface Props extends React.HTMLAttributes<HTMLDivElement> {}
}
export function TimelineContent({ className, ...props }: TimelineContent.Props) {
  return (
    <div
      data-slot="timeline-content"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export namespace TimelineDate {
  export interface Props extends React.HTMLAttributes<HTMLTimeElement> {
    asChild?: boolean;
  }
}
export function TimelineDate({
  asChild = false,
  className,
  ...props
}: TimelineDate.Props) {
  const Comp = asChild ? Slot.Root : "time";

  return (
    <Comp
      data-slot="timeline-date"
      className={cn(
        "mb-1 block font-medium text-muted-foreground text-xs group-data-[orientation=vertical]/timeline:max-sm:h-4",
        className,
      )}
      {...props}
    />
  );
}

export namespace TimelineHeader {
  export interface Props extends React.HTMLAttributes<HTMLDivElement> {}
}
export function TimelineHeader({ className, ...props }: TimelineHeader.Props) {
  return <div data-slot="timeline-header" className={cn(className)} {...props} />;
}

export namespace TimelineIndicator {
  export interface Props extends React.HTMLAttributes<HTMLDivElement> {
    asChild?: boolean;
  }
}

export function TimelineIndicator({
  asChild = false,
  className,
  children,
  ...props
}: TimelineIndicator.Props) {
  return (
    <div
      data-slot="timeline-indicator"
      className={cn(
        "group-data-[orientation=horizontal]/timeline:-top-6 group-data-[orientation=horizontal]/timeline:-translate-y-1/2 group-data-[orientation=vertical]/timeline:-left-6 group-data-[orientation=vertical]/timeline:-translate-x-1/2 absolute size-4 rounded-full border-2 border-accent-9 group-data-[orientation=vertical]/timeline:top-0 group-data-[orientation=horizontal]/timeline:left-0 group-data-completed/timeline-item:border-accent-9",
        className,
      )}
      aria-hidden="true"
      {...props}
    >
      {children}
    </div>
  );
}

export namespace TimelineItem {
  export interface Props extends React.HTMLAttributes<HTMLDivElement> {
    step: number;
  }
}
export function TimelineItem({ step, className, ...props }: TimelineItem.Props) {
  const { activeStep } = useTimeline();

  return (
    <div
      data-slot="timeline-item"
      className={cn(
        "group/timeline-item relative flex flex-1 flex-col gap-0.5 group-data-[orientation=vertical]/timeline:ms-8 group-data-[orientation=horizontal]/timeline:mt-8 group-data-[orientation=horizontal]/timeline:not-last:pe-8 group-data-[orientation=vertical]/timeline:not-last:pb-12 has-[+[data-completed]]:[&_[data-slot=timeline-separator]]:bg-surface-6",
        className,
      )}
      data-completed={step <= activeStep || undefined}
      {...props}
    />
  );
}

export namespace TimelineSeparator {
  export interface Props extends React.HTMLAttributes<HTMLDivElement> {}
}
export function TimelineSeparator({ className, ...props }: TimelineSeparator.Props) {
  return (
    <div
      data-slot="timeline-separator"
      className={cn(
        "group-data-[orientation=horizontal]/timeline:-top-6 group-data-[orientation=horizontal]/timeline:-translate-y-1/2 group-data-[orientation=vertical]/timeline:-left-6 group-data-[orientation=vertical]/timeline:-translate-x-1/2 absolute self-start bg-surface-6 group-last/timeline-item:hidden group-data-[orientation=horizontal]/timeline:h-0.5 group-data-[orientation=vertical]/timeline:h-[calc(100%-1rem-0.25rem)] group-data-[orientation=horizontal]/timeline:w-[calc(100%-1rem-0.25rem)] group-data-[orientation=vertical]/timeline:w-0.5 group-data-[orientation=horizontal]/timeline:translate-x-4.5 group-data-[orientation=vertical]/timeline:translate-y-4.5",
        className,
      )}
      aria-hidden="true"
      {...props}
    />
  );
}

export namespace TimelineTitle {
  export interface Props extends React.HTMLAttributes<HTMLHeadingElement> {}
}
export function TimelineTitle({ className, ...props }: TimelineTitle.Props) {
  return (
    <h3
      data-slot="timeline-title"
      className={cn("font-medium text-sm", className)}
      {...props}
    />
  );
}
