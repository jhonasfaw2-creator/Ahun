import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Icon } from "@/components/icons";
import { PhoneBar, Sidebar } from "@/components/nav";
import { Wordmark } from "@/components/wordmark";
import { requireUser } from "@/lib/session";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await requireUser();
  const t = await getTranslations("Common");
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        {t("skipToContent")}
      </a>
      <div className="mx-auto flex w-full max-w-[1120px]">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <header className="flex items-center justify-between px-5 pt-4 md:hidden">
            <Wordmark ariaLabel={t("homeAria")} />
            <Link href="/search" aria-label={t("searchStories")} className="tool -mr-2">
              <Icon name="search" size={22} />
            </Link>
          </header>
          <main id="main" className="mx-auto w-full max-w-[42rem] px-5 pb-32 pt-6 md:px-8 md:pb-24 md:pt-12">
            {children}
          </main>
        </div>
      </div>
      <PhoneBar />
    </>
  );
}
