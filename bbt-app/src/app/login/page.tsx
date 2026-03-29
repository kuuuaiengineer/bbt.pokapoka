import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { LoginPageClient } from "./LoginPageClient";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    redirect(sp.next?.startsWith("/") ? sp.next : "/calendar");
  }

  return <LoginPageClient next={sp.next} showError={Boolean(sp.error)} />;
}
