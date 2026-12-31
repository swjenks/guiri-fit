import type { Locale } from "../config";

/** Combined health + waiver + media consent (what members fill out on iPad). */
export function clientIntakePdfPath(locale: Locale): string {
  const lang = locale === "es" ? "es" : "en";
  return `/client-forms/templates/guirifit-client-intake-${lang}.pdf`;
}