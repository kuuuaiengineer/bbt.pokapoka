"use client";

import { AcceptInviteForm } from "@/components/AcceptInviteForm";
import { useLocale } from "@/contexts/LocaleContext";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SettingsClient({
  viewerRows,
}: {
  viewerRows: { viewer_id: string; created_at: string }[];
}) {
  const { t } = useLocale();
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function createInvite() {
    setBusy(true);
    setMsg(null);
    const supabase = createClient();
    const { data, error } = await supabase.rpc("create_share_invite");
    setBusy(false);
    if (error || !data) {
      setMsg(error?.message ?? t("settings.msgInviteFail"));
      return;
    }
    setToken(String(data));
    setCopied(false);
    setMsg(t("settings.msgInviteCreated"));
  }

  async function copyInviteUrl(inviteToken: string) {
    const url = `${window.location.origin}/invite/${encodeURIComponent(inviteToken)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setMsg(t("settings.msgCopyFail"));
    }
  }

  async function revoke(viewerId: string) {
    if (!confirm(t("settings.confirmRevoke"))) return;
    setBusy(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setBusy(false);
      return;
    }
    const { error } = await supabase
      .from("partner_shares")
      .delete()
      .eq("owner_id", user.id)
      .eq("viewer_id", viewerId);
    setBusy(false);
    if (error) {
      setMsg(t("settings.msgRevokeFail"));
      return;
    }
    setMsg(t("settings.msgRevoked"));
    router.refresh();
  }

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[var(--bbt-ink)]">{t("settings.title")}</h1>

      <section
        id="shared-settings"
        className="rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] p-5 shadow-[var(--bbt-shadow)] sm:p-6"
      >
        <h2 className="text-xl font-bold text-[var(--bbt-ink)]">{t("settings.shareHeading")}</h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--bbt-mute)]">
          {t("settings.shareIntroBefore")}
          <strong className="text-[var(--bbt-ink)]">{t("settings.shareIntroStrong1")}</strong>
          {t("settings.shareIntroMid")}
          <strong className="text-[var(--bbt-ink)]">{t("settings.shareIntroStrong2")}</strong>
          {t("settings.shareIntroAfter")}
        </p>

        <div className="mt-8 border-t border-[var(--bbt-border)] pt-6">
          <h3 className="text-base font-bold text-[var(--bbt-ink)]">{t("settings.inviteHeading")}</h3>
          <p className="mt-2 text-sm text-[var(--bbt-mute)]">
            {t("settings.inviteHelpBefore")}
            <strong className="text-[var(--bbt-ink)]">{t("settings.inviteHelpStrong")}</strong>
            {t("settings.inviteHelpAfter")}
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => void createInvite()}
            className="mt-4 min-h-11 rounded-2xl bg-[var(--bbt-accent-strong)] px-5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {t("settings.createInvite")}
          </button>
          {token ? (
            <div className="mt-4 space-y-3">
              <div>
                <p className="text-xs font-medium text-[var(--bbt-mute)]">
                  {t("settings.inviteUrlLabel")}
                </p>
                <div className="mt-1 rounded-2xl bg-stone-100 px-4 py-3 font-mono text-xs break-all text-[var(--bbt-ink)] sm:text-sm">
                  {typeof window !== "undefined"
                    ? `${window.location.origin}/invite/${encodeURIComponent(token)}`
                    : `/invite/${token}`}
                </div>
              </div>
              <button
                type="button"
                onClick={() => void copyInviteUrl(token)}
                className="min-h-10 rounded-2xl border border-[var(--bbt-border)] bg-white px-4 text-sm font-semibold text-[var(--bbt-ink)]"
              >
                {copied ? t("settings.copied") : t("settings.copyInvite")}
              </button>
              <details className="text-xs text-[var(--bbt-mute)]">
                <summary className="cursor-pointer text-[var(--bbt-ink)]">
                  {t("settings.detailsSummary")}
                </summary>
                <p className="mt-2">{t("settings.detailsBody")}</p>
                <div className="mt-2 rounded-xl bg-stone-50 px-3 py-2 font-mono break-all text-[var(--bbt-ink)]">
                  {token}
                </div>
              </details>
            </div>
          ) : null}
          {msg ? <p className="mt-3 text-sm text-[var(--bbt-ink)]">{msg}</p> : null}
        </div>

        <div className="mt-8 border-t border-[var(--bbt-border)] pt-6">
          <h3 className="text-base font-bold text-[var(--bbt-ink)]">
            {t("settings.partnerReceiveHeading")}
          </h3>
          <p className="mt-2 text-sm text-[var(--bbt-mute)]">
            {t("settings.partnerReceiveBefore")}
            <strong className="text-[var(--bbt-ink)]">{t("settings.partnerReceiveStrong")}</strong>
            {t("settings.partnerReceiveAfter")}
          </p>
          <AcceptInviteForm />
        </div>

        <div className="mt-8 border-t border-[var(--bbt-border)] pt-6">
          <h3 className="text-base font-bold text-[var(--bbt-ink)]">{t("settings.sharedWithHeading")}</h3>
          {viewerRows.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--bbt-mute)]">{t("settings.noViewersYet")}</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {viewerRows.map((v) => (
                <li
                  key={v.viewer_id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--bbt-border)] bg-white px-4 py-3 text-sm"
                >
                  <span className="font-mono text-xs text-[var(--bbt-mute)]">{v.viewer_id}</span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void revoke(v.viewer_id)}
                    className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700"
                  >
                    {t("settings.revoke")}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-[var(--bbt-border)] bg-[var(--bbt-card)] p-5 shadow-[var(--bbt-shadow)]">
        <h2 className="text-lg font-bold text-[var(--bbt-ink)]">{t("settings.accountHeading")}</h2>
        <button
          type="button"
          onClick={() => void signOut()}
          className="mt-3 min-h-11 rounded-2xl border border-[var(--bbt-border)] bg-white px-5 text-sm font-semibold text-[var(--bbt-ink)]"
        >
          {t("settings.signOut")}
        </button>
      </section>
    </div>
  );
}
