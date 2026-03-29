"use client";

import { useLocale } from "@/contexts/LocaleContext";
import type { MessageKey } from "@/i18n/dictionary";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const presets: { labelKey: MessageKey; value: string }[] = [
  { labelKey: "chart.range30", value: "30" },
  { labelKey: "chart.range60", value: "60" },
  { labelKey: "chart.range90", value: "90" },
];

export function ChartToolbar({ range }: { range: string }) {
  const { t } = useLocale();
  const pathname = usePathname();
  const sp = useSearchParams();
  const owner = sp.get("owner");

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {presets.map((p) => {
        const active = range === p.value;
        const clean = owner
          ? `${pathname}?owner=${encodeURIComponent(owner)}&range=${p.value}`
          : `${pathname}?range=${p.value}`;
        return (
          <Link
            key={p.value}
            href={clean}
            className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold ${
              active
                ? "bg-[var(--bbt-accent)] text-[var(--bbt-ink)] shadow-sm"
                : "bg-stone-100 text-[var(--bbt-mute)]"
            }`}
          >
            {t(p.labelKey)}
          </Link>
        );
      })}
    </div>
  );
}
