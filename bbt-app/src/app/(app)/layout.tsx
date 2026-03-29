import { AppNav } from "@/components/AppNav";
import { OfflineSync } from "@/components/OfflineSync";
import { PwaRegister } from "@/components/PwaRegister";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: incoming } = await supabase
    .from("partner_shares")
    .select("owner_id")
    .eq("viewer_id", user.id);

  const partnerOwnerIds = incoming?.map((r) => r.owner_id).filter(Boolean) ?? [];

  return (
    <>
      <PwaRegister />
      <AppNav email={user.email ?? undefined} partnerOwnerIds={partnerOwnerIds} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-3 py-6">{children}</main>
      <OfflineSync />
    </>
  );
}
