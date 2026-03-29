import { createClient } from "@/lib/supabase/server";
import { resolveDataContext } from "@/lib/view";
import { CalendarClient } from "./CalendarClient";

export default async function CalendarPage({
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

  const [{ data: entries }, { data: periods }] = await Promise.all([
    supabase
      .from("daily_entries")
      .select("entry_date, temp_c, had_intercourse")
      .eq("user_id", ctx.dataOwnerId)
      .order("entry_date", { ascending: true }),
    supabase
      .from("period_starts")
      .select("start_date, end_date")
      .eq("user_id", ctx.dataOwnerId)
      .order("start_date", { ascending: true }),
  ]);

  return (
    <CalendarClient
      entries={entries ?? []}
      periods={(periods ?? []) as { start_date: string; end_date: string | null }[]}
      readOnly={ctx.readOnly}
      dataOwnerId={ctx.dataOwnerId}
    />
  );
}
