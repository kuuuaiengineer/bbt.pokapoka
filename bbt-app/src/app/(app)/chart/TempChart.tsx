"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { cycleDayFromPeriodStart, type PeriodRow } from "@/lib/period-utils";
import type { DailyEntry } from "@/lib/types";
import { addDays, format } from "date-fns";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CHART_RIGHT_GUTTER_PX,
  CHART_Y_DOMAIN,
  CHART_Y_FINE_TICKS,
} from "./chart-layout-constants";

type ChartPoint = {
  date: string;
  full: string;
  cycleDay: number | null;
  temp: number | null;
  tempLine: number | null;
  measured: boolean;
};

function bridgeShortGaps(points: ChartPoint[]): ChartPoint[] {
  const out = points.map((p) => ({
    ...p,
    tempLine: p.temp,
  }));

  const idxMeasured = out.map((p, i) => (p.measured ? i : -1)).filter((i) => i >= 0);

  for (let p = 0; p < idxMeasured.length - 1; p++) {
    const i = idxMeasured[p];
    const j = idxMeasured[p + 1];
    const gap = j - i - 1;
    if (gap >= 1 && gap <= 2) {
      const t0 = out[i].tempLine!;
      const t1 = out[j].tempLine!;
      for (let k = 1; k <= gap; k++) {
        const v = t0 + ((t1 - t0) * k) / (gap + 1);
        out[i + k].tempLine = Math.round(v * 100) / 100;
      }
    }
  }

  return out;
}

function dayBoundaryXs(
  props: { width?: number; offset?: { left: number; right: number } },
  n: number,
): number[] {
  const width = props.width ?? 0;
  const left = props.offset?.left ?? 0;
  const right = props.offset?.right ?? 0;
  const plotW = width - left - right;
  if (n <= 1 || plotW <= 0) return [];
  const xs: number[] = [];
  for (let i = 1; i < n; i++) {
    xs.push(left + (i * plotW) / n);
  }
  return xs;
}

export function TempChart({
  rows,
  chartStart,
  dayCount,
  periods,
  onPickDate,
  hideYAxis = false,
}: {
  rows: Pick<DailyEntry, "entry_date" | "temp_c">[];
  chartStart: string;
  dayCount: number;
  periods: PeriodRow[];
  onPickDate?: (date: string) => void;
  hideYAxis?: boolean;
}) {
  const { t } = useLocale();
  const firstDate = new Date(`${chartStart}T12:00:00`);
  const rowMap = new Map(rows.map((r) => [r.entry_date, r]));
  const raw = Array.from({ length: dayCount }).map((_, i) => {
    const d = addDays(firstDate, i);
    const full = format(d, "yyyy-MM-dd");
    const row = rowMap.get(full);
    const temp = row?.temp_c != null ? Number(row.temp_c) : null;
    return {
      date: full.slice(5),
      full,
      cycleDay: cycleDayFromPeriodStart(full, periods),
      temp,
      tempLine: temp as number | null,
      measured: temp != null,
    } satisfies ChartPoint;
  });

  const data = bridgeShortGaps(raw);

  return (
    <div className={onPickDate ? "h-72 w-full min-w-0 cursor-pointer" : "h-72 w-full min-w-0"}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 8,
            right: CHART_RIGHT_GUTTER_PX,
            left: hideYAxis ? 0 : 8,
            bottom: 2,
          }}
          onClick={(state) => {
            const payload = (
              state as { activePayload?: Array<{ payload?: { full?: string } }> }
            ).activePayload?.[0]?.payload;
            if (payload?.full) onPickDate?.(payload.full);
          }}
        >
          <YAxis
            yAxisId="fine"
            orientation="left"
            domain={CHART_Y_DOMAIN}
            ticks={CHART_Y_FINE_TICKS}
            allowDataOverflow
            hide
            width={0}
          />
          <CartesianGrid
            strokeDasharray="1 1"
            stroke="#e5e0dc"
            verticalCoordinatesGenerator={(props) => dayBoundaryXs(props, data.length)}
            horizontal
            yAxisId="fine"
          />
          <XAxis
            dataKey="full"
            type="category"
            interval={0}
            tick={false}
            tickLine={false}
            axisLine={false}
            height={0}
            padding={{ left: 0, right: 0 }}
          />
          <YAxis
            yAxisId="main"
            orientation="left"
            domain={CHART_Y_DOMAIN}
            ticks={[35.5, 36, 36.5, 37, 37.5]}
            allowDataOverflow
            hide={hideYAxis}
            tick={{ fontSize: 10 }}
            stroke="#78716c"
            width={hideYAxis ? 0 : 40}
            tickFormatter={(v) => `${v}`}
          />
          <ReferenceLine
            yAxisId="main"
            y={36.7}
            stroke="#f9a8d4"
            strokeWidth={1}
            strokeDasharray="4 4"
            strokeOpacity={0.85}
          />
          <Tooltip
            formatter={(_value, _name, item) => {
              const p = item.payload as ChartPoint;
              if (p.measured && p.temp != null) {
                return [`${p.temp} ℃`, ""];
              }
              if (!p.measured && p.tempLine != null) {
                return [`${p.tempLine} ℃`, ""];
              }
              return [t("common.emDash"), ""];
            }}
            labelFormatter={(_, payload) => {
              const p = payload?.[0]?.payload as ChartPoint | undefined;
              return p?.full ?? "";
            }}
            contentStyle={{ borderRadius: 12, border: "1px solid #e7e2df" }}
          />
          <Line
            yAxisId="main"
            type="monotone"
            dataKey="tempLine"
            connectNulls={false}
            stroke="var(--bbt-chart-line)"
            strokeWidth={2}
            dot={(props) => {
              const { cx, cy, payload } = props as {
                cx: number;
                cy: number;
                payload: ChartPoint;
              };
              if (!payload?.measured) return null;
              return (
                <circle
                  cx={cx}
                  cy={cy}
                  r={3}
                  fill="var(--bbt-chart-line)"
                  stroke="var(--bbt-chart-line)"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (payload.full) onPickDate?.(payload.full);
                  }}
                  className="cursor-pointer"
                />
              );
            }}
            activeDot={
              onPickDate
                ? { r: 5, style: { cursor: "pointer" } }
                : { r: 5 }
            }
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
