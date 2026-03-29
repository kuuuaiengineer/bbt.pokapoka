import type { SupabaseClient } from "@supabase/supabase-js";

export type DataContext = {
  dataOwnerId: string;
  readOnly: boolean;
  /** Owner IDs this user may view (as viewer) */
  partnerOwnerIds: string[];
};

export async function resolveDataContext(
  supabase: SupabaseClient,
  userId: string,
  ownerParam: string | null | undefined,
): Promise<DataContext> {
  const { data: incoming } = await supabase
    .from("partner_shares")
    .select("owner_id")
    .eq("viewer_id", userId);

  const partnerOwnerIds = incoming?.map((r) => r.owner_id).filter(Boolean) ?? [];

  if (ownerParam && partnerOwnerIds.includes(ownerParam)) {
    return { dataOwnerId: ownerParam, readOnly: true, partnerOwnerIds };
  }

  return { dataOwnerId: userId, readOnly: false, partnerOwnerIds };
}

export function ownerQuery(ownerId: string | null | undefined) {
  if (!ownerId) return "";
  return `?owner=${encodeURIComponent(ownerId)}`;
}
