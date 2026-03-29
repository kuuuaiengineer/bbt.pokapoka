"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { getDateFnsLocale } from "@/i18n/date-locale";
import { format, parseISO } from "date-fns";

type Row = {
  start: string;
  end: string | null;
  cycleDays: number | null;
};

export function CyclesClient({ display }: { display: Row[] }) {
  const { locale, t } = useLocale();
  const dfLocale = getDateFnsLocale(locale);

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] p-5 shadow-[var(--bbt-shadow)]">
        <h1 className="text-xl font-bold text-[var(--bbt-ink)]">{t("cycles.title")}</h1>
        <p className="mt-2 text-sm text-[var(--bbt-mute)]">{t("cycles.intro")}</p>
        {display.length === 0 ? (
          <p className="mt-6 text-sm text-[var(--bbt-mute)]">{t("cycles.empty")}</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {display.map((r) => (
              <li
                key={r.start}
                className="flex flex-col gap-1 rounded-2xl border border-[var(--bbt-border)] bg-white px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
              >
                <span className="font-medium text-[var(--bbt-ink)]">
                  {format(
                    parseISO(r.start),
                    locale === "ja" ? "yyyy年M月d日" : "MMM d, yyyy",
                    { locale: dfLocale },
                  )}
                  {r.end ? (
                    <span className="font-normal text-[var(--bbt-mute)]">
                      {" "}
                      –{" "}
                      {format(
                        parseISO(r.end),
                        locale === "ja" ? "M月d日" : "MMM d",
                        { locale: dfLocale },
                      )}
                    </span>
                  ) : (
                    <span className="text-sm font-normal text-[var(--bbt-mute)]">
                      {t("cycles.endMissing")}
                    </span>
                  )}
                </span>
                <span className="text-sm text-[var(--bbt-mute)]">
                  {r.cycleDays != null
                    ? t("cycles.daysSincePrev", { days: r.cycleDays })
                    : t("cycles.firstRecord")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
