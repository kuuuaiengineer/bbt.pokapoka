"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AcceptInviteForm() {
  const { t } = useLocale();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setMsg(null);
    const trimmed = code.trim();
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setBusy(false);
      setMsg(t("acceptInvite.loginFirst"));
      return;
    }

    const { data, error } = await supabase.rpc("accept_partner_invite", {
      p_token: trimmed,
    });

    setBusy(false);
    if (error) {
      setMsg(error.message);
      return;
    }

    const ownerId = data as string;
    setMsg(t("acceptInvite.accepted"));
    router.push(`/calendar?owner=${encodeURIComponent(ownerId)}`);
    router.refresh();
  }

  return (
    <div className="mt-4 space-y-4">
      <label className="block text-sm font-medium text-[var(--bbt-ink)]" htmlFor="invite-code">
        {t("acceptInvite.label")}
      </label>
      <textarea
        id="invite-code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={3}
        placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
        className="w-full rounded-2xl border border-[var(--bbt-border)] bg-white px-4 py-3 font-mono text-sm text-[var(--bbt-ink)] outline-none focus:ring-2 focus:ring-[var(--bbt-accent-strong)]"
      />
      <button
        type="button"
        disabled={busy || code.trim().length < 10}
        onClick={() => void submit()}
        className="min-h-12 w-full rounded-2xl bg-[var(--bbt-accent-strong)] text-sm font-semibold text-white disabled:opacity-50"
      >
        {t("acceptInvite.submit")}
      </button>
      {msg ? <p className="text-sm text-[var(--bbt-ink)]">{msg}</p> : null}
    </div>
  );
}
