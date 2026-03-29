import { createClient } from "@/lib/supabase/server";
import { predictFromPeriodStarts } from "@/lib/predict";
import { resolveDataContext } from "@/lib/view";
import { subDays, format } from "date-fns";
import { SummaryClient } from "./SummaryClient";

export default async function SummaryPage({
  searchParams,
}: {
  searchParams: Promise<{ owner?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const ctx = await resolveDataContext(supabase, user.id, sp.owner);
  const from = format(subDays(new Date(), 90), "yyyy-MM-dd");

  const { data: entries } = await supabase
    .from("daily_entries")
    .select("entry_date, temp_c, had_intercourse, note")
    .eq("user_id", ctx.dataOwnerId)
    .gte("entry_date", from)
    .order("entry_date", { ascending: true });

  const { data: periods } = await supabase
    .from("period_starts")
    .select("start_date, end_date")
    .eq("user_id", ctx.dataOwnerId)
    .order("start_date", { ascending: true });

  const pred = predictFromPeriodStarts((periods ?? []).map((p) => p.start_date));

  return (
    <SummaryClient
      entries={entries ?? []}
      prediction={pred}
      periods={(periods ?? []) as { start_date: string; end_date: string | null }[]}
    />
  );
}
