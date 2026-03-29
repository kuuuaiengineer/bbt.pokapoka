"use client";

import { LangSwitchLabel } from "@/components/LangSwitchLabel";
import { useLocale } from "@/contexts/LocaleContext";
import Link from "next/link";

export function TermsPageClient() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div className="relative mx-auto max-w-lg px-4 py-10">
      <div className="absolute end-0 top-6">
        <button
          type="button"
          className="cursor-pointer rounded-full border border-[var(--bbt-border)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--bbt-ink)] shadow-sm"
          onClick={() => setLocale(locale === "ja" ? "en" : "ja")}
          aria-label={t("nav.langSwitchAria")}
        >
          <LangSwitchLabel to={locale === "ja" ? "en" : "ja"} />
        </button>
      </div>
      <h1 className="text-xl font-bold text-[var(--bbt-ink)]">{t("terms.title")}</h1>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--bbt-mute)]">
        <p>{t("terms.p1")}</p>
        <p>{t("terms.p2")}</p>
        <p>{t("terms.p3")}</p>
        <p>{t("terms.p4")}</p>
        <p>{t("terms.p5")}</p>
        <p>{t("terms.p6")}</p>
        <p>{t("terms.p7")}</p>
      </div>
      <p className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
        <Link
          href="/privacy"
          className="text-[var(--bbt-accent-strong)] underline underline-offset-2"
        >
          {t("terms.toPrivacy")}
        </Link>
        <Link
          href="/login"
          className="text-[var(--bbt-accent-strong)] underline underline-offset-2"
        >
          {t("terms.toLogin")}
        </Link>
      </p>
    </div>
  );
}
