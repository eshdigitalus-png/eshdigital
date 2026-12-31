import { en } from "./en";
import { ar } from "./ar";
import type { Locale } from "@/config/site";
import type { LocaleDictionary } from "./types";

const dictionaries: Record<Locale, LocaleDictionary> = {
  en,
  ar,
};

export function getDictionary(locale: Locale): LocaleDictionary {
  return dictionaries[locale];
}
