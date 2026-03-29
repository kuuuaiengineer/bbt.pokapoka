"use client";

import { LangSwitchLabel } from "@/components/LangSwitchLabel";
import { useLocale } from "@/contexts/LocaleContext";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const uuidRe =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function LangCorner() {
  const { locale, setLocale, t } = useLocale();
  return (
    <div className="absolute end-4 top-4">
      <button
        type="button"
        className="cursor-pointer rounded-full border border-[var(--bbt-border)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--bbt-ink)] shadow-sm"
        onClick={() => setLocale(locale === "ja" ? "en" : "ja")}
        aria-label={t("nav.langSwitchAria")}
      >
        <LangSwitchLabel to={locale === "ja" ? "en" : "ja"} />
      </button>
    </div>
  );
}

export function InviteAcceptClient({ token }: { token: string }) {
  const { t } = useLocale();
  const router = useRouter();
  const invalid = !uuidRe.test(token);
  const [status, setStatus] = useState<"working" | "login" | "error">("working");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (invalid) return;

    let cancelled = false;

    async function run() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (cancelled) return;

      if (!user) {
        setStatus("login");
        router.replace(`/login?next=${encodeURIComponent(`/invite/${token}`)}`);
        return;
      }

      const { data, error } = await supabase.rpc("accept_partner_invite", {
        p_token: token,
      });

      if (cancelled) return;

      if (error) {
        setStatus("error");
        setMessage(error.message);
        return;
      }

      const ownerId = data as string;
      router.replace(`/calendar?owner=${encodeURIComponent(ownerId)}`);
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [invalid, token, router]);

  if (invalid) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center px-4 py-12">
        <div className="relative w-full max-w-md rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] px-6 py-8 shadow-[var(--bbt-shadow)]">
          <LangCorner />
          <h1 className="text-lg font-bold text-[var(--bbt-ink)]">{t("invite.title")}</h1>
          <div className="mt-4 space-y-4">
            <p className="text-sm text-red-700">{t("invite.badLink")}</p>
            <p className="text-sm text-[var(--bbt-mute)]">{t("invite.usedLinkHelp")}</p>
            <Link
              href="/settings"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-2xl bg-[var(--bbt-accent-2)] px-5 text-sm font-semibold text-[var(--bbt-ink)]"
            >
              {t("invite.toSettings")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col items-center justify-center px-4 py-12">
      <div className="relative w-full max-w-md rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] px-6 py-8 shadow-[var(--bbt-shadow)]">
        <LangCorner />
        <h1 className="text-lg font-bold text-[var(--bbt-ink)]">{t("invite.title")}</h1>
        {status === "working" ? (
          <p className="mt-3 text-sm text-[var(--bbt-mute)]">{t("invite.working")}</p>
        ) : null}
        {status === "login" ? (
          <p className="mt-3 text-sm text-[var(--bbt-mute)]">{t("invite.redirectLogin")}</p>
        ) : null}
        {status === "error" && message ? (
          <div className="mt-4 space-y-4">
            <p className="text-sm text-red-700">{message}</p>
            <p className="text-sm text-[var(--bbt-mute)]">{t("invite.usedLinkHelp")}</p>
            <Link
              href="/settings"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-2xl bg-[var(--bbt-accent-2)] px-5 text-sm font-semibold text-[var(--bbt-ink)]"
            >
              {t("invite.toSettings")}
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
