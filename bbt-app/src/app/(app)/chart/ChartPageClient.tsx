"use client";

import { useLocale } from "@/contexts/LocaleContext";
import type { PeriodRow } from "@/lib/period-utils";
import type { DailyEntry } from "@/lib/types";
import { ChartSection } from "./ChartSection";
import { ChartToolbar } from "./ChartToolbar";

export function ChartPageClient({
  rangePreset,
  chartStart,
  dayCount,
  rows,
  periods,
  dataOwnerId,
  readOnly,
}: {
  rangePreset: number;
  chartStart: string;
  dayCount: number;
  rows: Pick<DailyEntry, "entry_date" | "temp_c" | "had_intercourse">[];
  periods: PeriodRow[];
  dataOwnerId: string;
  readOnly: boolean;
}) {
  const { t } = useLocale();

  return (
    <div className="rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] p-4 shadow-[var(--bbt-shadow)] sm:p-6">
      <h1 className="text-xl font-bold text-[var(--bbt-ink)]">{t("chart.title")}</h1>
      <ChartToolbar range={String(rangePreset)} />
      <div className="mt-4">
        <ChartSection
          rows={rows}
          periods={periods}
          chartStart={chartStart}
          dayCount={dayCount}
          dataOwnerId={dataOwnerId}
          readOnly={readOnly}
        />
      </div>
    </div>
  );
}
