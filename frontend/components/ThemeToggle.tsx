"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const flip = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("kickoff-dark", next ? "1" : "0");
    } catch {
      /* storage unavailable */
    }
    setDark(next);
  };
  return (
    <button onClick={flip} aria-pressed={dark} aria-label="Toggle dark mode"
      className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border2 bg-surface text-ink transition hover:shadow-md">
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
