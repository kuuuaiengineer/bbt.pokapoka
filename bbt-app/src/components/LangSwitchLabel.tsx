"use client";

import { useId } from "react";

/** 日の丸（SVG）。Windows でも確実に表示される。 */
export function FlagJp({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 3 2"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="3" height="2" fill="#fff" />
      <circle cx="1.5" cy="1" r="0.65" fill="#bc002d" />
    </svg>
  );
}

/** ユニオンジャック簡略版（SVG）。 */
export function FlagUk({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const clipId = `uk-clip-${id}`;
  return (
    <svg
      className={className}
      viewBox="0 0 60 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <clipPath id={clipId}>
        <path d="M30 15H60V30zM0 0v15h30zM0 30V15h30zM60 0v15H30z" />
      </clipPath>
      <path fill="#012169" d="M0 0h60v30H0z" />
      <path stroke="#fff" strokeWidth="6" d="M0 0l60 30M60 0L0 30" />
      <path
        stroke="#C8102E"
        strokeWidth="4"
        d="M0 0l60 30M60 0L0 30"
        clipPath={`url(#${clipId})`}
      />
      <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
      <path stroke="#C8102E" strokeWidth="6" d="M30 0v30M0 15h60" />
    </svg>
  );
}

const flagBox =
  "h-3.5 w-[1.3125rem] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10";

/**
 * 切り替え先言語用の表示（日本語 UI → 英語へ＝米字旗+ENG、英語 UI → 日本語へ＝日の丸+JP）
 */
export function LangSwitchLabel({ to }: { to: "en" | "ja" }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {to === "en" ? (
        <FlagUk className={flagBox} />
      ) : (
        <FlagJp className={flagBox} />
      )}
      <span>{to === "en" ? "ENG" : "JP"}</span>
    </span>
  );
}
