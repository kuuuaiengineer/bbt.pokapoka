import { enUS, ja } from "date-fns/locale";
import type { Locale } from "./types";

export function getDateFnsLocale(locale: Locale) {
  return locale === "en" ? enUS : ja;
}
