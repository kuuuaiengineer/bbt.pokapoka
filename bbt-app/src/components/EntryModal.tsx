"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { getDateFnsLocale } from "@/i18n/date-locale";
import { upsertQueue } from "@/lib/offline-queue";
import { createClient } from "@/lib/supabase/client";
import type { DailyEntry } from "@/lib/types";
import { findPeriodContaining, type PeriodRow } from "@/lib/period-utils";
import { format, parseISO } from "date-fns";
import { useEffect, useState } from "react";

type Props = {
  open: boolean;
  date: string | null;
  dataOwnerId: string;
  readOnly: boolean;
  onClose: () => void;
  onSaved?: () => void;
};

export function EntryModal({
  open,
  date,
  dataOwnerId,
  readOnly,
  onClose,
  onSaved,
}: Props) {
  const { locale, t } = useLocale();
  const dfLocale = getDateFnsLocale(locale);
  const titleFmt = locale === "ja" ? "M月d日 EEEE" : "MMM d, EEEE";

  const [temp, setTemp] = useState("");
  const [measuredAt, setMeasuredAt] = useState("");
  const [intercourse, setIntercourse] = useState(false);
  const [cycleStartDate, setCycleStartDate] = useState("");
  const [cycleEndDate, setCycleEndDate] = useState("");
  const [baselineCycleStart, setBaselineCycleStart] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "saving">("idle");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!open || !date) return;
      setStatus("loading");
      setMsg(null);
      const supabase = createClient();
      const [{ data: row }, { data: periods }] = await Promise.all([
        supabase
          .from("daily_entries")
          .select("*")
          .eq("user_id", dataOwnerId)
          .eq("entry_date", date)
          .maybeSingle(),
        supabase
          .from("period_starts")
          .select("start_date, end_date")
          .eq("user_id", dataOwnerId)
          .order("start_date", { ascending: true }),
      ]);
      if (cancelled) return;

      const plist = (periods ?? []) as PeriodRow[];
      const containing = findPeriodContaining(date, plist);

      setBaselineCycleStart(containing?.start_date ?? null);
      setCycleStartDate(containing?.start_date ?? "");
      setCycleEndDate(containing?.end_date ?? "");

      const r = row as DailyEntry | null;
      setTemp(r?.temp_c != null ? String(r.temp_c) : "");
      setMeasuredAt(r?.measured_at ? r.measured_at.slice(0, 5) : "");
      setIntercourse(r?.had_intercourse ?? false);
      setNote(r?.note ?? "");
      setStatus("idle");
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [open, date, dataOwnerId]);

  async function save() {
    if (!date || readOnly) return;
    setStatus("saving");
    setMsg(null);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user || user.id !== dataOwnerId) {
      setStatus("idle");
      setMsg(t("entry.msgOwnDataOnly"));
      return;
    }

    const tempNum = temp.trim() === "" ? null : Number(temp);
    if (temp.trim() !== "" && Number.isNaN(tempNum)) {
      setStatus("idle");
      setMsg(t("entry.msgInvalidTemp"));
      return;
    }

    if (cycleStartDate && cycleEndDate && cycleEndDate < cycleStartDate) {
      setStatus("idle");
      setMsg(t("entry.msgEndBeforeStart"));
      return;
    }

    const measured =
      measuredAt.trim() === ""
        ? null
        : measuredAt.length >= 5
          ? `${measuredAt.slice(0, 5)}:00`
          : null;

    const dailyRow = {
      user_id: user.id,
      entry_date: date,
      temp_c: tempNum,
      measured_at: measured,
      had_intercourse: intercourse,
      note: note.trim(),
      updated_at: new Date().toISOString(),
    };

    const applyPeriod = async () => {
      const start = cycleStartDate.trim();
      if (!start) {
        if (baselineCycleStart) {
          const { error } = await supabase
            .from("period_starts")
            .delete()
            .eq("user_id", user.id)
            .eq("start_date", baselineCycleStart);
          if (error) return error;
        }
        return null;
      }
      if (baselineCycleStart && baselineCycleStart !== start) {
        const { error: delErr } = await supabase
          .from("period_starts")
          .delete()
          .eq("user_id", user.id)
          .eq("start_date", baselineCycleStart);
        if (delErr) return delErr;
      }
      const end = cycleEndDate.trim() === "" ? null : cycleEndDate.trim();
      return (
        await supabase.from("period_starts").upsert(
          {
            user_id: user.id,
            start_date: start,
            end_date: end,
          },
          { onConflict: "user_id,start_date" },
        )
      ).error;
    };

    if (!navigator.onLine) {
      upsertQueue({
        entry_date: date,
        temp_c: tempNum,
        measured_at: measured,
        had_intercourse: intercourse,
        note: note.trim(),
        cycle_start: cycleStartDate.trim() || null,
        cycle_end: cycleEndDate.trim() || null,
        baseline_cycle_start: baselineCycleStart,
      });
      setStatus("idle");
      setMsg(t("entry.msgOfflineQueued"));
      onSaved?.();
      return;
    }

    const upsertRes = await supabase.from("daily_entries").upsert(dailyRow, {
      onConflict: "user_id,entry_date",
    });
    if (upsertRes.error) {
      upsertQueue({
        entry_date: date,
        temp_c: tempNum,
        measured_at: measured,
        had_intercourse: intercourse,
        note: note.trim(),
        cycle_start: cycleStartDate.trim() || null,
        cycle_end: cycleEndDate.trim() || null,
        baseline_cycle_start: baselineCycleStart,
      });
      setStatus("idle");
      setMsg(
        t("entry.msgUpsertFail", { detail: upsertRes.error.message }),
      );
      onSaved?.();
      return;
    }

    const pErr = await applyPeriod();
    if (pErr) {
      setStatus("idle");
      setMsg(t("entry.msgPeriodPartialFail"));
      onSaved?.();
      return;
    }

    setStatus("idle");
    setMsg(t("entry.msgSaved"));
    onSaved?.();
  }

  if (!open || !date) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-2 sm:items-center sm:p-4">
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] p-5 shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="entry-modal-title"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[var(--bbt-mute)]">{t("entry.subtitle")}</p>
            <h2 id="entry-modal-title" className="text-xl font-bold text-[var(--bbt-ink)]">
              {format(parseISO(date), titleFmt, { locale: dfLocale })}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-stone-100 px-3 py-1 text-sm text-[var(--bbt-ink)]"
          >
            {t("entry.close")}
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {status === "loading" ? (
            <p className="text-sm text-[var(--bbt-mute)]">{t("entry.loading")}</p>
          ) : null}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-[var(--bbt-ink)]">{t("entry.tempLabel")}</label>
              <input
                inputMode="decimal"
                placeholder={t("entry.tempPlaceholder")}
                value={temp}
                onChange={(e) => setTemp(e.target.value)}
                disabled={readOnly}
                className="mt-1 w-full rounded-2xl border border-[var(--bbt-border)] bg-white px-4 py-3 text-lg text-[var(--bbt-ink)] outline-none focus:ring-2 focus:ring-[var(--bbt-accent-strong)] disabled:opacity-70"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[var(--bbt-ink)]">{t("entry.timeLabel")}</label>
              <input
                type="time"
                value={measuredAt}
                onChange={(e) => setMeasuredAt(e.target.value)}
                disabled={readOnly}
                className="mt-1 w-full rounded-2xl border border-[var(--bbt-border)] bg-white px-4 py-3 text-base text-[var(--bbt-ink)] outline-none focus:ring-2 focus:ring-[var(--bbt-accent-strong)] disabled:opacity-70"
              />
            </div>
          </div>

          <label className="flex min-h-11 items-center gap-3 rounded-2xl border border-[var(--bbt-border)] bg-white px-4 py-2">
            <input
              type="checkbox"
              checked={intercourse}
              onChange={(e) => setIntercourse(e.target.checked)}
              disabled={readOnly}
              className="h-5 w-5"
            />
            <span className="text-sm font-medium text-[var(--bbt-ink)]">{t("entry.intercourse")}</span>
          </label>

          <div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-4">
            <p className="text-sm font-semibold text-[var(--bbt-ink)]">{t("entry.periodTitle")}</p>
            <p className="mt-1 text-xs text-[var(--bbt-mute)]">{t("entry.periodHelp")}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-[var(--bbt-ink)]">{t("entry.periodStart")}</label>
                <input
                  type="date"
                  value={cycleStartDate}
                  onChange={(e) => setCycleStartDate(e.target.value)}
                  disabled={readOnly}
                  className="mt-1 w-full rounded-2xl border border-[var(--bbt-border)] bg-white px-3 py-2 text-sm text-[var(--bbt-ink)] disabled:opacity-70"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--bbt-ink)]">
                  {t("entry.periodEndOptional")}
                </label>
                <input
                  type="date"
                  value={cycleEndDate}
                  onChange={(e) => setCycleEndDate(e.target.value)}
                  disabled={readOnly}
                  className="mt-1 w-full rounded-2xl border border-[var(--bbt-border)] bg-white px-3 py-2 text-sm text-[var(--bbt-ink)] disabled:opacity-70"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--bbt-ink)]">{t("entry.memoLabel")}</label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              disabled={readOnly}
              className="mt-1 w-full rounded-2xl border border-[var(--bbt-border)] bg-white px-4 py-3 text-base text-[var(--bbt-ink)] outline-none focus:ring-2 focus:ring-[var(--bbt-accent-strong)] disabled:opacity-70"
            />
          </div>

          {msg ? (
            <p className="rounded-2xl bg-stone-100 px-3 py-2 text-sm text-[var(--bbt-ink)]">{msg}</p>
          ) : null}

          {!readOnly ? (
            <button
              type="button"
              onClick={() => void save()}
              disabled={status === "saving" || status === "loading"}
              className="min-h-12 w-full rounded-2xl bg-[var(--bbt-accent-strong)] px-5 text-base font-semibold text-white disabled:opacity-60"
            >
              {status === "saving" ? t("entry.saving") : t("entry.save")}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
