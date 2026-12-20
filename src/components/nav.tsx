"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Icon, type IconName } from "@/components/icons";
import { Wordmark } from "@/components/wordmark";

interface Item {
  href: string;
  labelKey: "today" | "search" | "saved" | "posted" | "topics" | "sources" | "digest" | "settings";
  icon: IconName;
}

const MAIN: Item[] = [
  { href: "/", labelKey: "today", icon: "today" },
  { href: "/search", labelKey: "search", icon: "search" },
  { href: "/saved", labelKey: "saved", icon: "bookmark" },
  { href: "/posted", labelKey: "posted", icon: "posted" },
];

const MANAGE: Item[] = [
  { href: "/topics", labelKey: "topics", icon: "topics" },
  { href: "/sources", labelKey: "sources", icon: "sources" },
  { href: "/digest", labelKey: "digest", icon: "mail" },
  { href: "/settings", labelKey: "settings", icon: "settings" },
];

const PHONE: Item[] = [MAIN[0], MANAGE[0], MAIN[2], MAIN[3], MANAGE[3]];

function useActive() {
  const path = usePathname();
  return (href: string) => (href === "/" ? path === "/" || path.startsWith("/story") : path === href || path.startsWith(`${href}/`));
}

export function Sidebar() {
  const t = useTranslations("Nav");
  const tc = useTranslations("Common");
  const active = useActive();
  const link = (it: Item) => (
    <li key={it.href}>
      <Link
        href={it.href}
        aria-current={active(it.href) ? "page" : undefined}
        className={`flex items-center gap-3 rounded-full px-3.5 py-2.5 text-[0.95rem] font-semibold ${
          active(it.href) ? "bg-ink text-paper" : "text-mute hover:bg-ink/[0.07] hover:text-ink"
        }`}
      >
        <Icon name={it.icon} size={19} />
        {t(it.labelKey)}
      </Link>
    </li>
  );
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-8 px-4 py-8 md:flex">
      <div className="px-2">
        <Wordmark ariaLabel={tc("homeAria")} />
      </div>
      <nav aria-label={t("main")} className="flex flex-col gap-6">
        <ul className="flex flex-col gap-1">{MAIN.map(link)}</ul>
        <ul className="flex flex-col gap-1 border-t border-line pt-5">{MANAGE.map(link)}</ul>
      </nav>
    </aside>
  );
}

export function PhoneBar() {
  const t = useTranslations("Nav");
  const active = useActive();
  return (
    <nav aria-label={t("main")} className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto flex max-w-xl items-stretch justify-around">
        {PHONE.map((it) => {
          const on = active(it.href);
          return (
            <li key={it.href} className="flex-1">
              <Link
                href={it.href}
                aria-current={on ? "page" : undefined}
                className={`relative flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.7rem] font-semibold ${on ? "text-ink" : "text-mute"}`}
              >
                {on && <span className="absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-ink" />}
                <Icon name={it.icon} size={22} />
                {t(it.labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
