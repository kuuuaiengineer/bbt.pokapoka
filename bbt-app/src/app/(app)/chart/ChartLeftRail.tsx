"use client";

import { useLocale } from "@/contexts/LocaleContext";
import {
  CHART_LEFT_RAIL_PX,
  CHART_Y_TICKS,
  MARKER_ROW_BODY_CLASS,
  MARKER_ROW_DAY_CLASS,
  MARKER_ROW_MONTH_CLASS,
} from "./chart-layout-constants";

export function ChartLeftRail() {
  const { t } = useLocale();
  const ticks = [...CHART_Y_TICKS].reverse();

  const rowLabelClass = `${MARKER_ROW_BODY_CLASS} flex shrink-0 items-center justify-center border-b border-stone-200/80 px-0.5 text-center text-[9px] font-semibold leading-tight text-[var(--bbt-mute)]`;

  return (
    <div
      className="shrink-0 border-r border-stone-200 bg-[var(--bbt-card)]"
      style={{ width: CHART_LEFT_RAIL_PX }}
    >
      <div
        className={`${MARKER_ROW_MONTH_CLASS} shrink-0 border-b border-stone-200/80`}
        aria-hidden
      />
      <div className={`${MARKER_ROW_DAY_CLASS} shrink-0 border-b border-stone-200/60`} aria-hidden />
      <div className={rowLabelClass}>{t("chart.rowPeriod")}</div>
      <div className={rowLabelClass}>{t("chart.rowIntercourse")}</div>
      <div className="box-border flex h-72 shrink-0 flex-col pt-0 pb-1">
        <div className="flex min-h-0 flex-1 flex-col justify-between text-[10px] font-medium tabular-nums leading-none text-stone-500">
          {ticks.map((v) => (
            <span key={v} className="block pr-0.5 text-right">
              {v}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
