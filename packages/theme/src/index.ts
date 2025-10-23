import type { Options } from "unplugin-icons";
import unicons from "unplugin-icons/vite";
import type { Plugin } from "vite";

export function icons(options?: Options) {
  return unicons({
    compiler: "jsx",
    jsx: "react",
    iconCustomizer: (_, __, props) => {
      props["data-part"] = "icon";
    },
    ...(options ?? {}),
  }) as Array<Plugin<unknown>>;
}

export * from "@iconify-json/iconoir";
