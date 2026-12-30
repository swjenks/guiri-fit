import type { Locale } from "../config";
import { formatLegalAddress, legalBusiness } from "../../data/legalBusiness";
import { buildClientFormsIndex as buildEnClientForms, enLegal } from "./en";
import { buildClientFormsIndex as buildEsClientForms, esLegal } from "./es";

export { legalPaths } from "./paths";

export function interpolateLegal(text: string, locale: Locale): string {
  const lang = locale === "es" ? "es" : "en";
  return text
    .replaceAll("{{website}}", legalBusiness.website)
    .replaceAll("{{nie}}", legalBusiness.nie)
    .replaceAll("{{email}}", legalBusiness.email)
    .replaceAll("{{phone}}", legalBusiness.phone)
    .replaceAll("{{address}}", formatLegalAddress(lang))
    .replaceAll("{{insurance}}", legalBusiness.insuranceProvider)
    .replaceAll("{{minAge}}", String(legalBusiness.adultsOnlyMinAge));
}

export function getLegal(locale: Locale) {
  const pack = locale === "es" ? esLegal : enLegal;
  const clientFormsIndex =
    locale === "es" ? buildEsClientForms("es") : buildEnClientForms("en");

  const t = (text: string) => interpolateLegal(text, locale);

  return {
    footer: pack.footer,
    legalNotice: pack.legalNotice,
    privacy: pack.privacy,
    clientFormsIndex,
    intakeForm: pack.intakeForm,
    healthForm: pack.healthForm,
    waiver: pack.waiver,
    mediaConsent: pack.mediaConsent,
    t,
  };
}

export type LegalContent = ReturnType<typeof getLegal>;