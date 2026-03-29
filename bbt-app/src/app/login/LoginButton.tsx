"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { createClient } from "@/lib/supabase/client";

export function LoginButton({ next }: { next?: string }) {
  const { t } = useLocale();
  async function signIn() {
    const supabase = createClient();
    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next?.startsWith("/") ? next : "/calendar")}`;
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
  }

  return (
    <button
      type="button"
      onClick={() => void signIn()}
      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 text-base font-semibold text-[var(--bbt-ink)] shadow ring-1 ring-black/5 transition hover:bg-stone-50"
    >
      <span className="text-lg" aria-hidden>
        G
      </span>
      {t("login.signInGoogle")}
    </button>
  );
}
