import { createClient } from "@/lib/supabase/server";
import { SettingsClient } from "./SettingsClient";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: viewers } = await supabase
    .from("partner_shares")
    .select("viewer_id, created_at")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <SettingsClient
        viewerRows={(viewers ?? []).map((v) => ({
          viewer_id: v.viewer_id,
          created_at: v.created_at,
        }))}
      />
    </div>
  );
}
