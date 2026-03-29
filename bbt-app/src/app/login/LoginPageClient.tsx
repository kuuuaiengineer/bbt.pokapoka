"use client";

import { LangSwitchLabel } from "@/components/LangSwitchLabel";
import { useLocale } from "@/contexts/LocaleContext";
import Link from "next/link";
import { LoginButton } from "./LoginButton";

export function LoginPageClient({
  next,
  showError,
}: {
  next?: string;
  showError: boolean;
}) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div className="flex min-h-full flex-col items-center justify-center px-4 py-12">
      <div className="relative w-full max-w-md rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] px-8 py-10 shadow-[var(--bbt-shadow)]">
        <div className="absolute end-4 top-4">
          <button
            type="button"
            className="cursor-pointer rounded-full border border-[var(--bbt-border)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--bbt-ink)] shadow-sm"
            onClick={() => setLocale(locale === "ja" ? "en" : "ja")}
            aria-label={t("nav.langSwitchAria")}
          >
            <LangSwitchLabel to={locale === "ja" ? "en" : "ja"} />
          </button>
        </div>
        <p className="text-center text-sm font-medium text-[var(--bbt-mute)]">
          {t("login.tagline")}
        </p>
        <h1 className="mt-2 text-center text-2xl font-bold tracking-tight text-[var(--bbt-ink)]">
          {t("login.welcome")}
        </h1>
        <p className="mt-3 text-center text-sm leading-relaxed text-[var(--bbt-mute)]">
          {t("login.body")}
        </p>
        {showError ? (
          <p className="mt-4 rounded-2xl bg-red-50 px-3 py-2 text-center text-sm text-red-700">
            {t("login.error")}
          </p>
        ) : null}
        <div className="mt-8 flex flex-col gap-3">
          <LoginButton next={next} />
        </div>
        <p className="mt-8 text-center text-xs leading-relaxed text-[var(--bbt-mute)]">
          {t("login.legalPrefix")}
          <Link
            href="/privacy"
            className="text-[var(--bbt-accent-strong)] underline underline-offset-2"
          >
            {t("login.privacyLink")}
          </Link>
          {t("login.legalMiddle")}
          <Link
            href="/terms"
            className="text-[var(--bbt-accent-strong)] underline underline-offset-2"
          >
            {t("login.termsLink")}
          </Link>
          {t("login.legalSuffix")}
        </p>
      </div>
    </div>
  );
}
