"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const OPTIONS = ["system", "light", "dark"] as const;

export function ThemePicker() {
  const t = useTranslations("Theme");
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
    <div role="radiogroup" aria-label={t("label")} className="inline-flex rounded-full border border-line-strong p-0.5">
      {OPTIONS.map((id) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={theme === id}
          onClick={() => choose(id)}
          className={`min-h-10 rounded-full px-3.5 text-sm font-semibold ${theme === id ? "bg-ink text-paper" : "text-mute hover:text-ink"}`}
        >
          {t(id)}
        </button>
      ))}
    </div>
  );
}
