"use client";

import { EntryModal } from "@/components/EntryModal";
import { useLocale } from "@/contexts/LocaleContext";
import type { PeriodRow } from "@/lib/period-utils";
import type { DailyEntry } from "@/lib/types";
import { addDays, format } from "date-fns";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChartLeftRail } from "./ChartLeftRail";
import { ChartMarkerRowsScroll } from "./ChartMarkerRows";

function ChartLoading() {
  const { t } = useLocale();
  return (
    <p className="py-12 text-center text-sm text-[var(--bbt-mute)]">{t("chartSection.loadingChart")}</p>
  );
}

const TempChart = dynamic(() => import("./TempChart").then((m) => m.TempChart), {
  ssr: false,
  loading: () => <ChartLoading />,
});

export function ChartSection({
  rows,
  periods,
  chartStart,
  dayCount,
  dataOwnerId,
  readOnly,
}: {
  rows: Pick<DailyEntry, "entry_date" | "temp_c" | "had_intercourse">[];
  periods: PeriodRow[];
  chartStart: string;
  dayCount: number;
  dataOwnerId: string;
  readOnly: boolean;
}) {
  const { t } = useLocale();
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [viewportW, setViewportW] = useState(0);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [manualDate, setManualDate] = useState(format(new Date(), "yyyy-MM-dd"));

  const hasPoints = rows.some((r) => r.temp_c != null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setViewportW(el.clientWidth));
    ro.observe(el);
    setViewportW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const innerWidth = useMemo(() => {
    if (viewportW <= 0) return undefined;
    return Math.max(viewportW, (viewportW * dayCount) / 30);
  }, [viewportW, dayCount]);

  const dates = useMemo(() => {
    const start = chartStart;
    return Array.from({ length: dayCount }, (_, i) =>
      format(addDays(new Date(`${start}T12:00:00`), i), "yyyy-MM-dd"),
    );
  }, [chartStart, dayCount]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-2">
        <label className="text-xs font-medium text-[var(--bbt-mute)]">
          {t("chartSection.pickDateLabel")}
          <input
            type="date"
            value={manualDate}
            onChange={(e) => setManualDate(e.target.value)}
            className="mt-1 block rounded-xl border border-[var(--bbt-border)] bg-white px-3 py-2 text-sm text-[var(--bbt-ink)]"
          />
        </label>
        <button
          type="button"
          onClick={() => setSelectedDate(manualDate)}
          className="min-h-10 rounded-xl bg-[var(--bbt-accent-2)] px-4 text-sm font-semibold text-[var(--bbt-ink)]"
        >
          {t("chartSection.openEntry")}
        </button>
      </div>

      <div className="flex w-full min-w-0 overflow-hidden rounded-xl border border-stone-200/90 bg-[var(--bbt-card)] shadow-sm ring-1 ring-black/[0.03]">
        <ChartLeftRail />
        <div
          ref={scrollRef}
          className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden overscroll-x-contain"
        >
          <div
            style={innerWidth != null ? { width: innerWidth } : { minWidth: "100%" }}
            className="min-w-0"
          >
            <ChartMarkerRowsScroll dates={dates} rows={rows} periods={periods} />
            <TempChart
              rows={rows}
              chartStart={chartStart}
              dayCount={dayCount}
              periods={periods}
              onPickDate={setSelectedDate}
              hideYAxis
            />
          </div>
        </div>
      </div>

      {!hasPoints ? (
        <p className="text-center text-xs text-[var(--bbt-mute)]">{t("chartSection.hintNoPoints")}</p>
      ) : null}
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
