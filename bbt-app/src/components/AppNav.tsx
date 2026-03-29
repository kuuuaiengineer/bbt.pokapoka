"use client";

import { LangSwitchLabel } from "@/components/LangSwitchLabel";
import { useLocale } from "@/contexts/LocaleContext";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const links = [
  { href: "/calendar", key: "nav.calendar" as const },
  { href: "/chart", key: "nav.chart" as const },
  { href: "/cycles", key: "nav.cycles" as const },
  { href: "/summary", key: "nav.summary" as const },
  { href: "/settings", key: "nav.settings" as const },
] as const;

export function AppNav({
  email,
  partnerOwnerIds,
}: {
  email: string | undefined;
  partnerOwnerIds: string[];
}) {
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();
  const sp = useSearchParams();
  const owner = sp.get("owner");
  const q = owner ? `?owner=${encodeURIComponent(owner)}` : "";

  const firstPartner = partnerOwnerIds[0] ?? null;
  const showPartnerToggle =
    partnerOwnerIds.length > 0 && firstPartner && !owner;
  const showBackMine = Boolean(owner);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--bbt-border)] bg-[var(--bbt-card)]/95 backdrop-blur-md">
      {owner ? (
        <div className="border-b border-amber-100 bg-amber-50/90 px-4 py-2 text-center text-xs font-medium text-amber-900">
          {t("nav.partnerBanner")}
        </div>
      ) : null}
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-3 py-2">
        <Link
          href={`/calendar${q}`}
          className="cursor-pointer text-sm font-bold text-[var(--bbt-ink)]"
        >
          {t("nav.brandWarm")}
          <span className="text-[var(--bbt-accent-strong)]">{t("nav.brandTemp")}</span>
          {t("nav.brandNote")}
        </Link>
        <nav
          className="flex flex-1 flex-wrap items-center justify-end gap-1 sm:gap-2"
          aria-label={t("nav.mainMenuAria")}
        >
          {links.map(({ href, key }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={`${href}${q}`}
                className={`cursor-pointer rounded-full px-3 py-2 text-xs font-medium transition sm:text-sm ${
                  active
                    ? "bg-[var(--bbt-accent)] text-[var(--bbt-ink)] shadow-sm"
                    : "text-[var(--bbt-mute)] hover:bg-stone-100"
                }`}
              >
                {t(key)}
              </Link>
            );
          })}
          <button
            type="button"
            className="shrink-0 cursor-pointer rounded-full border border-[var(--bbt-border)] bg-white px-2.5 py-1.5 text-xs font-semibold text-[var(--bbt-ink)] shadow-sm sm:px-3 sm:text-sm"
            onClick={() => setLocale(locale === "ja" ? "en" : "ja")}
            aria-label={t("nav.langSwitchAria")}
          >
            <LangSwitchLabel to={locale === "ja" ? "en" : "ja"} />
          </button>
        </nav>
      </div>
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-2 border-t border-[var(--bbt-border)] px-3 py-2 text-xs text-[var(--bbt-mute)]">
        <span className="truncate">{email ?? t("nav.signedInFallback")}</span>
        {showPartnerToggle ? (
          <Link
            href={`${pathname}?owner=${encodeURIComponent(firstPartner)}`}
            className="ml-auto cursor-pointer rounded-full bg-[var(--bbt-accent-2)] px-3 py-1 font-medium text-[var(--bbt-ink)]"
          >
            {t("nav.partnerViewRecords")}
          </Link>
        ) : null}
        {showBackMine ? (
          <Link
            href={pathname}
            className="ml-auto cursor-pointer rounded-full bg-stone-100 px-3 py-1 font-medium text-[var(--bbt-ink)]"
          >
            {t("nav.backToMine")}
          </Link>
        ) : null}
      </div>
    </header>
  );
}
