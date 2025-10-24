import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../cn";
import { Text } from "../text";

const dataListRootVariants = cva("wrap-anywhere grid size-full min-w-0 gap-4", {
  variants: {
    layout: {
      vertical: "grid-cols-1 **:data-[part='data-list-item']:col-auto",
      horizontal:
        "@max-sm/data-list:grid-cols-1 grid-cols-[auto_1fr] **:data-[part='data-list-item']:@max-sm/data-list:col-auto **:data-[part='data-list-item']:col-[span_2]",
    },
  },
});

export namespace DataListRoot {
  export interface Variant extends VariantProps<typeof dataListRootVariants> {}
  export interface Props extends React.ComponentProps<"dl">, DataListRoot.Variant {}
}
export function DataListRoot({
  className,
  layout = "horizontal",
  ...props
}: DataListRoot.Props) {
  return (
    <span className="@container/data-list" data-layout={layout}>
      <Text
        className={dataListRootVariants({ layout, className })}
        render={(props) => <dl {...props} />}
        {...props}
      />
    </span>
  );
}

export namespace DataListItem {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function DataListItem({ className, ...props }: DataListItem.Props) {
  return (
    <div
      data-part="data-list-item"
      className={cn("items-[first-baseline] grid grid-cols-subgrid", className)}
      {...props}
    />
  );
}

export namespace DataListLabel {
  export interface Props extends React.ComponentProps<"dt"> {}
}
export function DataListLabel({ className, ...props }: DataListLabel.Props) {
  return (
    <Text
      size="sm"
      weight="plus"
      data-part="data-list-label"
      className={cn(
        "@max-sm/data-list:mb-2 mb-0 flex text-surface-12 before:content-['']",
        className,
      )}
      render={(props) => <dt {...props} />}
      {...props}
    />
  );
}

export namespace DataListValue {
  export interface Props extends React.ComponentProps<"dd"> {}
}
export function DataListValue({ className, ...props }: DataListValue.Props) {
  return (
    <Text
      size="sm"
      className={cn("m-0 flex min-w-0 before:content-['']", className)}
      render={(props) => <dd {...props} />}
      {...props}
    />
  );
}
