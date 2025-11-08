import { objectKeys } from "@project/utils";
import { ScriptOnce } from "@tanstack/react-router";
import { createClientOnlyFn, createIsomorphicFn } from "@tanstack/react-start";
import React from "react";
import * as v from "valibot";

export * as theme from "./theme";

export const key = "theme";

export const options = { dark: "dark", light: "light", auto: "auto" } as const;

export const Mode = v.picklist(objectKeys(options));
export type Mode = v.InferOutput<typeof Mode>;

export const Resolved = v.picklist(["light", "dark"]);
export type Resolved = v.InferOutput<typeof Resolved>;

const getStoredThemeMode = createIsomorphicFn()
  .server((): Mode => "auto")
  .client((): Mode => {
    try {
      const storedTheme = localStorage.getItem(key);
      return v.parse(Mode, storedTheme);
    } catch {
      return "auto";
    }
  });

const setStoredThemeMode = createClientOnlyFn((theme: Mode) => {
  try {
    const parsedTheme = v.parse(Mode, theme);
    localStorage.setItem(key, parsedTheme);
  } catch {
    console.error("Failed to set theme mode");
  }
});

const getSystemTheme = createIsomorphicFn()
  .server((): Resolved => "light")
  .client(
    (): Resolved =>
      window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  );

const updateThemeClass = createClientOnlyFn((themeMode: Mode) => {
  const root = document.documentElement;
  root.removeAttribute("data-theme");
  root.removeAttribute("data-auto");
  const newTheme = themeMode === "auto" ? getSystemTheme() : themeMode;
  root.setAttribute("data-theme", newTheme);

  if (themeMode === "auto") {
    root.setAttribute("data-auto", "true");
  }
});

const setupPreferredListener = createClientOnlyFn(() => {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = () => updateThemeClass("auto");
  mediaQuery.addEventListener("change", handler);
  return () => mediaQuery.removeEventListener("change", handler);
});

const getNextTheme = createClientOnlyFn((current: Mode) => {
  const themes: Mode[] =
    getSystemTheme() === "dark" ? ["auto", "light", "dark"] : ["auto", "dark", "light"];
  return themes[(themes.indexOf(current) + 1) % themes.length] as Mode;
});

const themeDetectorScript = (() => {
  function themeFn() {
    try {
      const storedTheme = localStorage.getItem("theme") || "auto";
      const validTheme = ["light", "dark", "auto"].includes(storedTheme)
        ? storedTheme
        : "auto";

      if (validTheme === "auto") {
        const autoTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
        document.documentElement.setAttribute("data-auto", "true");
        document.documentElement.setAttribute("data-theme", autoTheme);
      } else {
        document.documentElement.setAttribute("data-theme", validTheme);
      }
    } catch {
      const autoTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
      document.documentElement.setAttribute("data-auto", "true");
      document.documentElement.setAttribute("data-theme", autoTheme);
    }
  }
  return `(${themeFn.toString()})();`;
})();

type ThemeContextProps = {
  themeMode: Mode;
  resolvedTheme: Resolved;
  setTheme: (theme: Mode) => void;
  toggle: () => void;
};
const ThemeContext = React.createContext<ThemeContextProps | undefined>(undefined);

type ThemeProviderProps = {
  children: React.ReactNode;
};
export function ThemeProvider({ children }: ThemeProviderProps) {
  const [themeMode, setThemeMode] = React.useState<Mode>(getStoredThemeMode);

  React.useEffect(() => {
    if (themeMode !== "auto") return;
    return setupPreferredListener();
  }, [themeMode]);

  const resolvedTheme = themeMode === "auto" ? getSystemTheme() : themeMode;

  const setTheme = (newTheme: Mode) => {
    setThemeMode(newTheme);
    setStoredThemeMode(newTheme);
    updateThemeClass(newTheme);
  };

  const toggleMode = () => {
    setTheme(getNextTheme(themeMode));
  };

  return (
    <ThemeContext.Provider
      value={{ themeMode, resolvedTheme, setTheme, toggle: toggleMode }}
    >
      <ScriptOnce>{themeDetectorScript}</ScriptOnce>
      {children}
    </ThemeContext.Provider>
  );
}

export function use() {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
