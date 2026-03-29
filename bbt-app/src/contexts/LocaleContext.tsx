"use client";

import {
  dictionaries,
  interpolate,
  type MessageKey,
} from "@/i18n/dictionary";
import {
  type Locale,
  BBT_LOCALE_COOKIE,
  BBT_LOCALE_STORAGE,
} from "@/i18n/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "ja";
  try {
    const v = localStorage.getItem(BBT_LOCALE_STORAGE);
    if (v === "en" || v === "ja") return v;
  } catch {
    /* ignore */
  }
  const m = document.cookie.match(
    new RegExp(`(?:^|; )${BBT_LOCALE_COOKIE}=([^;]*)`),
  );
  const c = m?.[1] ? decodeURIComponent(m[1]) : "";
  if (c === "en" || c === "ja") return c;
  return "ja";
}

type LocaleContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (
    key: MessageKey,
    vars?: Record<string, string | number>,
  ) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ja");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // One-shot hydration from localStorage / cookie (default ja on SSR).
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-mount sync
    setLocaleState(readStoredLocale());
    setReady(true);
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem(BBT_LOCALE_STORAGE, l);
    } catch {
      /* ignore */
    }
    document.cookie = `${BBT_LOCALE_COOKIE}=${encodeURIComponent(l)};path=/;max-age=31536000;SameSite=Lax`;
    document.documentElement.lang = l === "en" ? "en" : "ja";
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = locale === "en" ? "en" : "ja";
    document.title = dictionaries[locale]["meta.title"];
  }, [locale, ready]);

  const t = useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) => {
      const table = dictionaries[locale];
      const fallback = dictionaries.ja;
      const raw = table[key] ?? fallback[key] ?? key;
      return interpolate(raw, vars);
    },
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}
