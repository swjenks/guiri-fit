import type { Locale } from "../config";

export const clientFormPdfSlugs = {
  health: "health-questionnaire",
  waiver: "waiver",
  media: "media-consent",
} as const;

export type ClientFormPdfSlug =
  (typeof clientFormPdfSlugs)[keyof typeof clientFormPdfSlugs];

/** Filesystem folder (under `public/`) served at `/client-forms/templates/`. */
export const clientFormPdfPublicDir = "public/client-forms/templates";

/** Combined health + waiver + media consent (what members fill out on iPad). */
export function clientIntakePdfPath(locale: Locale): string {
  const lang = locale === "es" ? "es" : "en";
  return `/client-forms/templates/guirifit-client-intake-${lang}.pdf`;
}

/** Single-form template (regenerate with `npm run generate:client-pdfs`). */
export function clientFormPdfPath(
  locale: Locale,
  slug: ClientFormPdfSlug,
): string {
  const lang = locale === "es" ? "es" : "en";
  return `/client-forms/templates/guirifit-${slug}-${lang}.pdf`;
}