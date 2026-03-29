import { addDays, differenceInCalendarDays, format, parseISO } from "date-fns";

export type PeriodRow = { start_date: string; end_date: string | null };

/** その日が含まれる生理レコード（start_date 昇順で解決） */
export function findPeriodContaining(day: string, periods: PeriodRow[]): PeriodRow | null {
  const sorted = [...periods].sort((a, b) => a.start_date.localeCompare(b.start_date));
  const d = parseISO(day);
  for (let i = 0; i < sorted.length; i++) {
    const p = sorted[i];
    const start = parseISO(p.start_date);
    const end = p.end_date
      ? parseISO(p.end_date)
      : i + 1 < sorted.length
        ? addDays(parseISO(sorted[i + 1].start_date), -1)
        : parseISO(format(new Date(), "yyyy-MM-dd"));
    if (d >= start && d <= end) return p;
  }
  return null;
}

/** 日表示用: この日が生理区間に入るか */
export function isInPeriodSpan(day: string, periods: PeriodRow[]): boolean {
  return findPeriodContaining(day, periods) !== null;
}

export function isPeriodStartDay(day: string, periods: PeriodRow[]): boolean {
  return periods.some((p) => p.start_date === day);
}

export function isPeriodEndDay(day: string, periods: PeriodRow[]): boolean {
  return periods.some((p) => p.end_date === day);
}

/**
 * 直近の生理開始日からの経過日数（開始日当日 = 1）。
 * 開始記録より前の日は null。
 */
export function cycleDayFromPeriodStart(day: string, periods: PeriodRow[]): number | null {
  if (periods.length === 0) return null;
  const starts = [...periods].map((p) => p.start_date).sort();
  let last: string | null = null;
  for (const s of starts) {
    if (s <= day) last = s;
  }
  if (!last) return null;
  return differenceInCalendarDays(parseISO(day), parseISO(last)) + 1;
}
