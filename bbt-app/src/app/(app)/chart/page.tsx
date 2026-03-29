import { createClient } from "@/lib/supabase/server";
import { resolveDataContext } from "@/lib/view";
import { differenceInCalendarDays, format, parseISO, subDays } from "date-fns";
import { ChartPageClient } from "./ChartPageClient";

export default async function ChartPage({
  searchParams,
}: {
  searchParams: Promise<{ owner?: string; range?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const ctx = await resolveDataContext(supabase, user.id, sp.owner);
  const rangePreset = sp.range === "90" ? 90 : sp.range === "60" ? 60 : 30;
  const today = new Date();
  const windowStartStr = format(subDays(today, rangePreset - 1), "yyyy-MM-dd");

  const [{ data: firstEntry }, { data: firstPeriod }, { data: periods }] = await Promise.all([
    supabase
      .from("daily_entries")
      .select("entry_date")
      .eq("user_id", ctx.dataOwnerId)
      .order("entry_date", { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("period_starts")
      .select("start_date")
      .eq("user_id", ctx.dataOwnerId)
      .order("start_date", { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("period_starts")
      .select("start_date, end_date")
      .eq("user_id", ctx.dataOwnerId)
      .order("start_date", { ascending: true }),
  ]);

  const candidates = [firstEntry?.entry_date, firstPeriod?.start_date].filter(
    (d): d is string => typeof d === "string" && d.length > 0,
  );
  const earliestStr =
    candidates.length === 0 ? null : candidates.reduce((a, b) => (a < b ? a : b));
  const chartStartStr =
    earliestStr != null && earliestStr > windowStartStr ? earliestStr : windowStartStr;

  const todayCal = parseISO(`${format(today, "yyyy-MM-dd")}T12:00:00`);
  const chartStartCal = parseISO(`${chartStartStr}T12:00:00`);
  const dayCount = differenceInCalendarDays(todayCal, chartStartCal) + 1;

  const { data: rows } = await supabase
    .from("daily_entries")
    .select("entry_date, temp_c, had_intercourse")
    .eq("user_id", ctx.dataOwnerId)
    .gte("entry_date", chartStartStr)
    .order("entry_date", { ascending: true });

  return (
    <ChartPageClient
      rangePreset={rangePreset}
      chartStart={chartStartStr}
      dayCount={dayCount}
      rows={rows ?? []}
      periods={(periods ?? []) as { start_date: string; end_date: string | null }[]}
      dataOwnerId={ctx.dataOwnerId}
      readOnly={ctx.readOnly}
    />
  );
}
