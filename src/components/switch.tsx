"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState, useTransition } from "react";

export function ActionSwitch({ on, action, label }: { on: boolean; action: (next: boolean) => Promise<void>; label: string }) {
  const [value, setValue] = useState(on);
  const [pending, start] = useTransition();
  useEffect(() => setValue(on), [on]);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={label}
      disabled={pending}
      onClick={() => {
        const next = !value;
        setValue(next);
        start(async () => {
          await action(next);
        });
      }}
      className={`relative h-8 w-14 shrink-0 rounded-full border transition-colors before:absolute before:-inset-1 before:content-[''] ${value ? "border-ink bg-ink" : "border-line-strong bg-line"}`}
    >
      <span
        className={`absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full transition-all ${value ? "left-[calc(100%-1.75rem)] bg-sun" : "left-1 bg-raise"}`}
        style={{ boxShadow: "0 0 0 1.5px var(--ink)" }}
      />
    </button>
  );
}

const LEVELS = [
  { labelKey: "less", value: 0.5 },
  { labelKey: "normal", value: 1 },
  { labelKey: "more", value: 1.6 },
] as const;

export function BoostControl({ value, action, name }: { value: number; action: (boost: number) => Promise<void>; name: string }) {
  const t = useTranslations("Boost");
  const nearest = LEVELS.reduce((a, b) => (Math.abs(b.value - value) < Math.abs(a.value - value) ? b : a)).value;
  const [current, setCurrent] = useState(nearest);
  const [, start] = useTransition();
  useEffect(() => setCurrent(nearest), [nearest]);
  return (
    <div role="radiogroup" aria-label={t("aria", { topic: name })} className="inline-flex rounded-full border border-line-strong p-0.5">
      {LEVELS.map((l) => (
        <button
          key={l.value}
          type="button"
          role="radio"
          aria-checked={current === l.value}
          onClick={() => {
            setCurrent(l.value);
            start(async () => {
              await action(l.value);
            });
          }}
          className={`min-h-10 rounded-full px-3.5 text-sm font-semibold ${current === l.value ? "bg-ink text-paper" : "text-mute hover:text-ink"}`}
        >
          {t(l.labelKey)}
        </button>
      ))}
    </div>
  );
}
