import { addDays, differenceInCalendarDays, parseISO } from "date-fns";

export type PredictionMessage =
  | { kind: "need_more" }
  | { kind: "next_near" }
  | {
      kind: "avg_based";
      recentLength: number;
      avgRounded: number;
    };

export type Prediction = {
  nextPeriod: Date | null;
  predictedOvulation: Date | null;
  avgCycleDays: number | null;
  message: PredictionMessage;
};

/** Simple calendar-based prediction; not medical advice. */
export function predictFromPeriodStarts(
  starts: string[],
  today: Date = new Date(),
): Prediction {
  const sorted = [...starts]
    .map((s) => parseISO(s))
    .filter((d) => !Number.isNaN(d.getTime()))
    .sort((a, b) => a.getTime() - b.getTime());

  if (sorted.length < 2) {
    return {
      nextPeriod: null,
      predictedOvulation: null,
      avgCycleDays: null,
      message: { kind: "need_more" },
    };
  }

  const lengths: number[] = [];
  for (let i = 1; i < sorted.length; i++) {
    lengths.push(differenceInCalendarDays(sorted[i], sorted[i - 1]));
  }

  const recent = lengths.slice(-6);
  const avg =
    recent.reduce((a, b) => a + b, 0) / Math.max(1, recent.length);
  const avgRounded = Math.round(avg * 10) / 10;

  const lastStart = sorted[sorted.length - 1];
  const nextPeriod = addDays(lastStart, Math.round(avg));
  const predictedOvulation = addDays(nextPeriod, -14);

  const message: PredictionMessage =
    nextPeriod <= today
      ? { kind: "next_near" }
      : {
          kind: "avg_based",
          recentLength: recent.length,
          avgRounded,
        };

  return {
    nextPeriod,
    predictedOvulation,
    avgCycleDays: avgRounded,
    message,
  };
}
