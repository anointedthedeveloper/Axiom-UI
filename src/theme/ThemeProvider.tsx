import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { darkTokens, lightTokens } from "./tokens";

export type ColorMode = "light" | "dark" | "system";

interface ThemeContextValue {
  colorMode: ColorMode;
  resolvedMode: "light" | "dark";
  setColorMode: (mode: ColorMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyTokens(tokens: typeof lightTokens, root: HTMLElement): void {
  for (const [key, value] of Object.entries(tokens)) {
    root.style.setProperty(key, value);
  }
}

function getSystemPreference(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultMode?: ColorMode;
}

export function ThemeProvider({ children, defaultMode = "system" }: ThemeProviderProps) {
  const [colorMode, setColorModeState] = useState<ColorMode>(defaultMode);
  const [systemMode, setSystemMode] = useState<"light" | "dark">(getSystemPreference);

  const resolvedMode: "light" | "dark" = colorMode === "system" ? systemMode : colorMode;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => setSystemMode(e.matches ? "dark" : "light");
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    applyTokens(resolvedMode === "dark" ? darkTokens : lightTokens, root);
    root.setAttribute("data-ax-theme", resolvedMode);
  }, [resolvedMode]);

  const setColorMode = useCallback((mode: ColorMode) => {
    setColorModeState(mode);
  }, []);

  return (
    <ThemeContext.Provider value={{ colorMode, resolvedMode, setColorMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
