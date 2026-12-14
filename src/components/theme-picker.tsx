"use client";

import { useEffect, useState } from "react";

const OPTIONS = [
  { id: "system", label: "Match device" },
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
] as const;

export function ThemePicker() {
  const [theme, setTheme] = useState<string>("system");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ahun-theme");
      if (saved === "light" || saved === "dark") setTheme(saved);
    } catch {
      /* storage can be blocked */
    }
  }, []);

  const choose = (id: string) => {
    setTheme(id);
    try {
      if (id === "system") {
        localStorage.removeItem("ahun-theme");
        delete document.documentElement.dataset.theme;
      } else {
        localStorage.setItem("ahun-theme", id);
        document.documentElement.dataset.theme = id;
      }
    } catch {
      /* storage can be blocked */
    }
  };

  return (
    <div role="radiogroup" aria-label="Theme" className="inline-flex rounded-full border border-line-strong p-0.5">
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={theme === o.id}
          onClick={() => choose(o.id)}
          className={`min-h-10 rounded-full px-3.5 text-sm font-semibold ${theme === o.id ? "bg-ink text-paper" : "text-mute hover:text-ink"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
