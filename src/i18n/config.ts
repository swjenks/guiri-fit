export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  es: "ES",
};

export function resolveLocale(currentLocale: string | undefined): Locale {
  return currentLocale === "es" ? "es" : defaultLocale;
}
