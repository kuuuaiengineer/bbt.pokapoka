import { CyclesClient } from "./CyclesClient";
import { createClient } from "@/lib/supabase/server";
import { resolveDataContext } from "@/lib/view";
import { differenceInCalendarDays, parseISO } from "date-fns";

export default async function CyclesPage({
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

  const { data: periods } = await supabase
    .from("period_starts")
    .select("start_date, end_date")
    .eq("user_id", ctx.dataOwnerId)
    .order("start_date", { ascending: true });

  const asc = periods ?? [];

  const rows = asc.map((p, i) => ({
    start: p.start_date,
    end: p.end_date as string | null,
    cycleDays:
      i === 0
        ? null
        : differenceInCalendarDays(
            parseISO(p.start_date),
            parseISO(asc[i - 1].start_date),
          ),
  }));

  const display = [...rows].reverse();

  return <CyclesClient display={display} />;
}
