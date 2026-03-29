"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { createClient } from "@/lib/supabase/client";
import { clearQueue, loadQueue, removeQueuedDate } from "@/lib/offline-queue";
import { useEffect, useState } from "react";

async function flushPeriodForRow(
  supabase: ReturnType<typeof createClient>,
  userId: string,
  row: import("@/lib/offline-queue").QueuedEntry,
) {
  const start = row.cycle_start?.trim() || "";
  if (!start) {
    if (row.baseline_cycle_start) {
      const { error } = await supabase
        .from("period_starts")
        .delete()
        .eq("user_id", userId)
        .eq("start_date", row.baseline_cycle_start);
      if (error) return error;
    }
    return null;
  }
  if (row.baseline_cycle_start && row.baseline_cycle_start !== start) {
    const { error } = await supabase
      .from("period_starts")
      .delete()
      .eq("user_id", userId)
      .eq("start_date", row.baseline_cycle_start);
    if (error) return error;
  }
  const end = row.cycle_end?.trim() || null;
  const { error } = await supabase.from("period_starts").upsert(
    {
      user_id: userId,
      start_date: start,
      end_date: end,
    },
    { onConflict: "user_id,start_date" },
  );
  return error;
}

export function OfflineSync() {
  const { t } = useLocale();
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function flush() {
      if (!navigator.onLine) return;
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const queued = loadQueue();
      if (queued.length === 0) return;

      let ok = 0;
      for (const row of queued) {
        const { error } = await supabase.from("daily_entries").upsert(
          {
            user_id: user.id,
            entry_date: row.entry_date,
            temp_c: row.temp_c,
            measured_at: row.measured_at,
            had_intercourse: row.had_intercourse,
            note: row.note,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id,entry_date" },
        );
        if (error) continue;

        const pErr = await flushPeriodForRow(supabase, user.id, row);
        if (pErr) continue;

        removeQueuedDate(row.entry_date);
        ok++;
      }

      if (!cancelled && ok > 0) {
        setMsg(t("offline.synced", { count: ok }));
        if (loadQueue().length === 0) clearQueue();
        window.setTimeout(() => setMsg(null), 4000);
      }
    }

    void flush();
    window.addEventListener("online", flush);
    return () => {
      cancelled = true;
      window.removeEventListener("online", flush);
    };
  }, [t]);

  if (!msg) return null;
  return (
    <div className="fixed bottom-4 left-1/2 z-50 max-w-sm -translate-x-1/2 rounded-2xl bg-[var(--bbt-ink)] px-4 py-3 text-center text-sm text-white shadow-lg">
      {msg}
    </div>
  );
}
