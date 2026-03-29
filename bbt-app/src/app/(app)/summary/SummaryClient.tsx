"use client";

import { useLocale } from "@/contexts/LocaleContext";
import type { MessageKey } from "@/i18n/dictionary";
import { getDateFnsLocale } from "@/i18n/date-locale";
import type { Prediction } from "@/lib/predict";
import { isInPeriodSpan, type PeriodRow } from "@/lib/period-utils";
import { format, parseISO } from "date-fns";
import { useState } from "react";

type Row = {
  entry_date: string;
  temp_c: number | null;
  had_intercourse: boolean;
  note: string;
};

function predictionCopy(
  pred: Prediction,
  t: (k: MessageKey, v?: Record<string, string | number>) => string,
) {
  switch (pred.message.kind) {
    case "need_more":
      return t("prediction.needMore");
    case "next_near":
      return t("prediction.nextNear");
    case "avg_based":
      return t("prediction.avgBased", {
        recentLength: pred.message.recentLength,
        avgRounded: pred.message.avgRounded,
      });
    default:
      return "";
  }
}

export function SummaryClient({
  entries,
  prediction,
  periods,
}: {
  entries: Row[];
  prediction: Prediction;
  periods: PeriodRow[];
}) {
  const { locale, t } = useLocale();
  const dfLocale = getDateFnsLocale(locale);
  const dash = t("common.emDash");

  const [showTemp, setShowTemp] = useState(true);
  const [showIntercourse, setShowIntercourse] = useState(true);
  const [showNote, setShowNote] = useState(true);
  const [showPrediction, setShowPrediction] = useState(true);
  const [showPeriods, setShowPeriods] = useState(true);

  const hasPeriods = periods.length > 0;
  const dateFmt = locale === "ja" ? "M月d日" : "MMM d";

  return (
    <div className="space-y-6 print:shadow-none">
      <div className="rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] p-5 shadow-[var(--bbt-shadow)] print:border-stone-300">
        <h1 className="text-xl font-bold text-[var(--bbt-ink)]">{t("summary.title")}</h1>
        <p className="mt-2 text-sm text-[var(--bbt-mute)]">{t("summary.intro")}</p>

        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          <Toggle
            label={t("summary.toggleTemp")}
            on={showTemp}
            set={setShowTemp}
            t={t}
          />
          <Toggle
            label={t("summary.toggleIntercourse")}
            on={showIntercourse}
            set={setShowIntercourse}
            t={t}
          />
          <Toggle label={t("summary.toggleNote")} on={showNote} set={setShowNote} t={t} />
          <Toggle
            label={t("summary.togglePrediction")}
            on={showPrediction}
            set={setShowPrediction}
            t={t}
          />
          <Toggle
            label={t("summary.togglePeriods")}
            on={showPeriods}
            set={setShowPeriods}
            t={t}
          />
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="mt-4 hidden min-h-11 rounded-2xl bg-[var(--bbt-accent-strong)] px-5 text-sm font-semibold text-white print:!hidden sm:inline-flex sm:items-center sm:justify-center"
        >
          {t("summary.print")}
        </button>
        <p className="mt-2 text-xs text-[var(--bbt-mute)] print:hidden sm:hidden">
          {t("summary.printHintMobile")}
        </p>

        {showPrediction ? (
          <section className="mt-6 rounded-2xl bg-gradient-to-br from-[#fff7fb] to-[#f3f8ff] p-4 print:from-transparent print:to-transparent">
            <h2 className="text-sm font-bold text-[var(--bbt-ink)]">{t("summary.predictionHeading")}</h2>
            <p className="mt-1 text-xs text-[var(--bbt-mute)]">{predictionCopy(prediction, t)}</p>
            <p className="mt-2 text-sm text-[var(--bbt-ink)]">
              {t("summary.predictionNextPeriod")}:{" "}
              {prediction.nextPeriod
                ? format(prediction.nextPeriod, dateFmt, { locale: dfLocale })
                : dash}
              {" / "}
              {t("summary.predictionOvulation")}:{" "}
              {prediction.predictedOvulation
                ? format(prediction.predictedOvulation, dateFmt, { locale: dfLocale })
                : dash}
            </p>
          </section>
        ) : null}

        {showPeriods && hasPeriods ? (
          <section className="mt-4">
            <h2 className="text-sm font-bold text-[var(--bbt-ink)]">{t("summary.periodHeading")}</h2>
            <ul className="mt-2 flex flex-wrap gap-2 text-sm text-[var(--bbt-ink)]">
              {periods.map((p) => (
                <li key={p.start_date} className="rounded-full bg-rose-50 px-3 py-1">
                  {format(parseISO(p.start_date), "M/d", { locale: dfLocale })}
                  {p.end_date
                    ? `–${format(parseISO(p.end_date), "M/d", { locale: dfLocale })}`
                    : t("summary.periodEndMissing")}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-6 overflow-x-auto">
          <h2 className="text-sm font-bold text-[var(--bbt-ink)]">{t("summary.tableHeading")}</h2>
          <table className="mt-2 w-full min-w-[280px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--bbt-border)] text-[var(--bbt-mute)]">
                <th className="py-2 pr-2">{t("summary.colDate")}</th>
                {showTemp ? <th className="py-2 pr-2">{t("summary.colTemp")}</th> : null}
                {showIntercourse ? (
                  <th className="py-2 pr-2">{t("summary.colIntercourse")}</th>
                ) : null}
                {showNote ? <th className="py-2">{t("summary.colNote")}</th> : null}
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.entry_date} className="border-b border-stone-100 align-top">
                  <td className="py-2 pr-2 whitespace-nowrap text-[var(--bbt-ink)]">
                    {format(parseISO(e.entry_date), dateFmt, { locale: dfLocale })}
                    {isInPeriodSpan(e.entry_date, periods) ? (
                      <span className="ml-2 text-xs text-rose-600">{t("summary.periodTag")}</span>
                    ) : null}
                  </td>
                  {showTemp ? (
                    <td className="py-2 pr-2 font-mono text-[var(--bbt-ink)]">
                      {e.temp_c != null ? `${e.temp_c}` : dash}
                    </td>
                  ) : null}
                  {showIntercourse ? (
                    <td className="py-2 pr-2 text-[var(--bbt-ink)]">
                      {e.had_intercourse ? t("summary.yesIntercourse") : dash}
                    </td>
                  ) : null}
                  {showNote ? (
                    <td className="py-2 text-[var(--bbt-ink)] whitespace-pre-wrap">
                      {e.note || dash}
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
          {entries.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--bbt-mute)]">{t("summary.noRows")}</p>
          ) : null}
        </section>

        <p className="mt-6 text-xs text-[var(--bbt-mute)]">{t("summary.disclaimer")}</p>
      </div>
    </div>
  );
}

function Toggle({
  label,
  on,
  set,
  t,
}: {
  label: string;
  on: boolean;
  set: (v: boolean) => void;
  t: (k: MessageKey, v?: Record<string, string | number>) => string;
}) {
  return (
    <button
      type="button"
      onClick={() => set(!on)}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
        on ? "bg-[var(--bbt-accent)] text-[var(--bbt-ink)]" : "bg-stone-100 text-[var(--bbt-mute)]"
      }`}
    >
      {label}: {on ? t("summary.toggleOn") : t("summary.toggleOff")}
    </button>
  );
}
