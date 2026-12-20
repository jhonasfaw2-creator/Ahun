"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState, useTransition } from "react";
import { authClient } from "@/lib/auth-client";
import { SubmitButton } from "@/components/submit-button";
import { safeNext } from "@/lib/format";

function errorText(err: { message?: string } | null | undefined, fallback: string): string {
  const m = err?.message?.trim();
  return m && m.length < 160 ? m : fallback;
}

function GoogleButton({ next, label }: { next: string; label: string }) {
  const t = useTranslations("Auth");
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        className="btn btn-quiet w-full"
        disabled={pending}
        onClick={() =>
          start(async () => {
            setError(null);
            const res = await authClient.signIn.social({ provider: "google", callbackURL: safeNext(next) });
            if (res.error) setError(errorText(res.error, t("googleError")));
          })
        }
      >
        {pending ? t("openingGoogle") : label}
      </button>
      {error && (
        <p role="alert" className="text-[0.95rem] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function Divider({ google }: { google: boolean }) {
  const t = useTranslations("Auth");
  if (!google) return null;
  return (
    <div className="flex items-center gap-3 text-sm text-mute" aria-hidden="true">
      <span className="h-px flex-1 bg-line" />
      {t("or")}
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

/** Sign in with email and password. On success the session refreshes, so the app opens on the next page. */
export function SignInForm({ next, google }: { next: string; google: boolean }) {
  const t = useTranslations("Auth");
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  // Signing in again means a possibly different person: forget any stories cached for offline reading.
  useEffect(() => {
    navigator.serviceWorker?.controller?.postMessage("clear");
  }, []);

  return (
    <div className="flex w-full flex-col gap-4">
      {google && (
        <>
          <GoogleButton next={next} label={t("continueGoogle")} />
          <Divider google={google} />
        </>
      )}
      <form
        className="flex w-full flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const email = String(form.get("email") ?? "").trim();
          const password = String(form.get("password") ?? "");
          setError(null);
          start(async () => {
            const res = await authClient.signIn.email({ email, password });
            if (res.error) {
              setError(errorText(res.error, t("badCredentials")));
              return;
            }
            router.replace(safeNext(next));
            router.refresh();
          });
        }}
      >
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">{t("email")}</span>
          <input name="email" type="email" autoComplete="email" required autoFocus className="field" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">{t("password")}</span>
          <input name="password" type="password" autoComplete="current-password" required minLength={8} className="field" />
        </label>
        <SubmitButton pending={t("signingIn")}>{t("signIn")}</SubmitButton>
        {error && (
          <p role="alert" className="text-[0.95rem] text-danger">
            {error}
          </p>
        )}
      </form>
      <p className="text-[0.95rem] text-mute">
        {t("newToAhun")}{" "}
        <Link href={`/signup${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-link underline underline-offset-2">
          {t("createAccountLink")}
        </Link>
      </p>
    </div>
  );
}

/** Create an account with email and password. */
export function SignUpForm({ next, google }: { next: string; google: boolean }) {
  const t = useTranslations("Auth");
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  return (
    <div className="flex w-full flex-col gap-4">
      {google && (
        <>
          <GoogleButton next={next} label={t("signupGoogle")} />
          <Divider google={google} />
        </>
      )}
      <form
        className="flex w-full flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const name = String(form.get("name") ?? "").trim();
          const email = String(form.get("email") ?? "").trim();
          const password = String(form.get("password") ?? "");
          setError(null);
          start(async () => {
            const res = await authClient.signUp.email({ email, password, name });
            if (res.error) {
              setError(errorText(res.error, t("signupError")));
              return;
            }
            router.replace(safeNext(next));
            router.refresh();
          });
        }}
      >
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">{t("name")}</span>
          <input name="name" type="text" autoComplete="name" required maxLength={80} autoFocus className="field" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">{t("email")}</span>
          <input name="email" type="email" autoComplete="email" required className="field" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">{t("password")}</span>
          <input name="password" type="password" autoComplete="new-password" required minLength={8} className="field" />
        </label>
        <p className="text-sm text-mute">{t("passwordHint")}</p>
        <SubmitButton pending={t("creating")}>{t("createAccount")}</SubmitButton>
        {error && (
          <p role="alert" className="text-[0.95rem] text-danger">
            {error}
          </p>
        )}
      </form>
      <p className="text-[0.95rem] text-mute">
        {t("alreadyHave")}{" "}
        <Link href={`/login${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-link underline underline-offset-2">
          {t("signInLink")}
        </Link>
      </p>
    </div>
  );
}
