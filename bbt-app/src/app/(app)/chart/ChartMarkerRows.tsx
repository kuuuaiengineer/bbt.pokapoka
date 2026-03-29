"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { getDateFnsLocale } from "@/i18n/date-locale";
import {
  cycleDayFromPeriodStart,
  isInPeriodSpan,
  type PeriodRow,
} from "@/lib/period-utils";
import type { DailyEntry } from "@/lib/types";
import { format, parseISO } from "date-fns";
import type { Locale as DateFnsLocale } from "date-fns";
import { useMemo } from "react";
import {
  CHART_RIGHT_GUTTER_PX,
  MARKER_ROW_BODY_CLASS,
  MARKER_ROW_DAY_CLASS,
  MARKER_ROW_MONTH_CLASS,
} from "./chart-layout-constants";

/** 周期日が無い日（初回生理開始より前など）は、列が空にならないよう月内の日を表示する */
function displayDayNumber(dayIso: string, cycleDay: number | null): string {
  if (cycleDay != null) return String(cycleDay);
  const d = Number(dayIso.slice(8, 10));
  return Number.isFinite(d) ? String(d) : "";
}

function buildMonthSpans(dates: string[], monthPattern: string, dfLocale: DateFnsLocale) {
  const spans: { label: string; span: number }[] = [];
  let i = 0;
  while (i < dates.length) {
    const ym = dates[i].slice(0, 7);
    let j = i + 1;
    while (j < dates.length && dates[j].slice(0, 7) === ym) j++;
    spans.push({
      label: format(parseISO(dates[i]), monthPattern, { locale: dfLocale }),
      span: j - i,
    });
    i = j;
  }
  return spans;
}

/**
 * グラフと同じ「日数分の等幅列」。左ラベル列は ChartLeftRail 側。
 */
export function ChartMarkerRowsScroll({
  dates,
  rows,
  periods,
}: {
  dates: string[];
  rows: Pick<DailyEntry, "entry_date" | "had_intercourse">[];
  periods: PeriodRow[];
}) {
  const { t, locale } = useLocale();
  const dfLocale = getDateFnsLocale(locale);
  const byDate = new Map(rows.map((r) => [r.entry_date, r]));
  const n = dates.length;
  const colTemplate = n > 0 ? `repeat(${n}, minmax(0, 1fr))` : "1fr";

  const monthPattern = locale === "ja" ? "M月" : "MMM";
  const monthSpans = useMemo(
    () => buildMonthSpans(dates, monthPattern, dfLocale),
    [dates, monthPattern, dfLocale],
  );

  const cycleDays = useMemo(
    () => dates.map((d) => cycleDayFromPeriodStart(d, periods)),
    [dates, periods],
  );

  return (
    <div
      className="box-border w-full shrink-0"
      style={{ paddingRight: CHART_RIGHT_GUTTER_PX }}
    >
      <div
        className={`grid ${MARKER_ROW_MONTH_CLASS} divide-x divide-stone-200/80 border-b border-stone-200/60 text-[10px] font-semibold leading-none text-[var(--bbt-ink)]`}
        style={{ gridTemplateColumns: colTemplate }}
      >
        {monthSpans.map((cell, idx) => (
          <div
            key={`${cell.label}-${idx}`}
            className="flex items-center justify-center overflow-hidden"
            style={{ gridColumn: `span ${cell.span}` }}
          >
            {cell.label}
          </div>
        ))}
      </div>
      <div
        className={`grid ${MARKER_ROW_DAY_CLASS} divide-x divide-stone-200/80 border-b border-stone-200/60 text-[9px] leading-none text-[var(--bbt-mute)] sm:text-[10px]`}
        style={{ gridTemplateColumns: colTemplate }}
      >
        {cycleDays.map((cd, idx) => (
          <div key={dates[idx]} className="flex items-center justify-center overflow-hidden">
            <span className="tabular-nums">{displayDayNumber(dates[idx], cd)}</span>
          </div>
        ))}
      </div>
      <div
        className={`grid ${MARKER_ROW_BODY_CLASS} divide-x divide-stone-200/80 border-b border-stone-200/60`}
        style={{ gridTemplateColumns: colTemplate }}
      >
        {dates.map((d) => (
          <div key={d} className="flex items-center justify-center">
            {isInPeriodSpan(d, periods) ? (
              <span
                className="select-none text-[10px] leading-none sm:text-[11px]"
                title={t("calendar.periodStampTitle")}
                aria-hidden
              >
                🩸
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div
        className={`grid ${MARKER_ROW_BODY_CLASS} divide-x divide-stone-200/80 border-b border-stone-200/80`}
        style={{ gridTemplateColumns: colTemplate }}
      >
        {dates.map((d) => {
          const ix = byDate.get(d)?.had_intercourse;
          return (
            <div key={d} className="flex items-center justify-center">
              {ix ? (
                <span
                  className="select-none text-[11px] leading-none text-[#f9a8d4] sm:text-[12px]"
                  title={t("calendar.intercourseStampTitle")}
                  aria-hidden
                >
                  ♥
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
