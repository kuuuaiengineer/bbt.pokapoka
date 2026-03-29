"use client";

import { EntryModal } from "@/components/EntryModal";
import { useLocale } from "@/contexts/LocaleContext";
import { getDateFnsLocale } from "@/i18n/date-locale";
import { isInPeriodSpan, type PeriodRow } from "@/lib/period-utils";
import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type Row = {
  entry_date: string;
  temp_c: number | null;
  had_intercourse: boolean;
};

/** Fixed Monday for weekday header labels */
const WEEK_REF_MONDAY = parseISO("2024-01-01");

export function CalendarClient({
  entries,
  periods,
  readOnly,
  dataOwnerId,
}: {
  entries: Row[];
  periods: PeriodRow[];
  readOnly: boolean;
  dataOwnerId: string;
}) {
  const { locale, t } = useLocale();
  const dfLocale = getDateFnsLocale(locale);
  const router = useRouter();
  const [cursor, setCursor] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const byDate = useMemo(() => {
    const m = new Map<string, Row>();
    entries.forEach((e) => m.set(e.entry_date, e));
    return m;
  }, [entries]);

  const gridDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(cursor), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [cursor]);

  const monthTitle =
    locale === "ja"
      ? format(cursor, "yyyy年 M月", { locale: dfLocale })
      : format(cursor, "MMMM yyyy", { locale: dfLocale });

  return (
    <div className="rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] p-4 shadow-[var(--bbt-shadow)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-[var(--bbt-ink)]">{monthTitle}</h1>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setCursor((c) => addMonths(c, -1))}
            className="min-h-10 rounded-full bg-stone-100 px-4 text-sm font-semibold text-[var(--bbt-ink)]"
          >
            {t("calendar.prevMonth")}
          </button>
          <button
            type="button"
            onClick={() => setCursor((c) => addMonths(c, 1))}
            className="min-h-10 rounded-full bg-stone-100 px-4 text-sm font-semibold text-[var(--bbt-ink)]"
          >
            {t("calendar.nextMonth")}
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-medium text-[var(--bbt-mute)]">
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} className="py-2">
            {format(addDays(WEEK_REF_MONDAY, i), "EEE", { locale: dfLocale })}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {gridDays.map((day) => {
          const key = format(day, "yyyy-MM-dd");
          const inMonth = isSameMonth(day, cursor);
          const row = byDate.get(key);
          const inPeriod = isInPeriodSpan(key, periods);
          const intercourse = Boolean(row?.had_intercourse);
          const labelParts = [
            format(day, "yyyy-MM-dd"),
            row?.temp_c != null ? `${row.temp_c}℃` : null,
            inPeriod ? t("calendar.ariaPeriod") : null,
            intercourse ? t("calendar.ariaIntercourse") : null,
          ].filter(Boolean);
          return (
            <button
              type="button"
              key={key}
              onClick={() => setSelectedDate(key)}
              aria-label={labelParts.join(" · ")}
              className={`flex min-h-[4.25rem] flex-col rounded-2xl border p-1 text-left transition sm:min-h-[5rem] sm:p-1.5 ${
                inMonth
                  ? inPeriod
                    ? "border-rose-100 bg-rose-50/70 shadow-sm"
                    : "border-[var(--bbt-border)] bg-white shadow-sm"
                  : "border-transparent bg-stone-50/60 text-stone-400"
              }`}
            >
              <span
                className={`text-xs font-semibold leading-none ${inMonth ? "text-[var(--bbt-ink)]" : ""}`}
              >
                {format(day, "d")}
              </span>
              {row?.temp_c != null ? (
                <span className="mt-0.5 block font-mono text-[9px] leading-tight tracking-tight text-[var(--bbt-accent-strong)] tabular-nums sm:text-[10px]">
                  {row.temp_c}℃
                </span>
              ) : (
                <span className="mt-0.5 block min-h-[0.875rem]" aria-hidden />
              )}
              <div className="mt-auto flex min-h-[1.125rem] items-end justify-between gap-0.5 pt-0.5">
                <span className="flex min-w-0 flex-1 items-end justify-start leading-none">
                  {inPeriod ? (
                    <span
                      className="select-none text-[10px] leading-none sm:text-[11px]"
                      title={t("calendar.periodStampTitle")}
                      aria-hidden
                    >
                      🩸
                    </span>
                  ) : null}
                </span>
                <span className="flex items-end justify-end leading-none">
                  {intercourse ? (
                    <span
                      className="select-none text-[12px] leading-none text-[#f9a8d4] drop-shadow-[0_0_0.5px_rgba(251,113,133,0.35)] sm:text-[13px]"
                      title={t("calendar.intercourseStampTitle")}
                      aria-hidden
                    >
                      ♥
                    </span>
                  ) : null}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-[var(--bbt-mute)]">
        {readOnly ? t("calendar.hintReadOnly") : t("calendar.hintEdit")}
      </p>

      <EntryModal
        open={selectedDate !== null}
        date={selectedDate}
        dataOwnerId={dataOwnerId}
        readOnly={readOnly}
        onClose={() => setSelectedDate(null)}
        onSaved={() => router.refresh()}
      />
    </div>
  );
}
