"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Mode = "light" | "dark" | "system";
const Ctx = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({ mode: "system", setMode: () => {} });

export function ThemeProvider({ defaultMode, children }: { defaultMode: Mode; children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>(defaultMode);

  useEffect(() => {
    const stored = window.localStorage.getItem("theme-mode") as Mode | null;
    if (stored) setMode(stored);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const dark =
        mode === "dark" ||
        (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      root.classList.toggle("dark", dark);
    };
    apply();
    window.localStorage.setItem("theme-mode", mode);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [mode]);

  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}

export const useThemeMode = () => useContext(Ctx);
