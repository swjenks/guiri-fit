/** Identifying data for aviso legal / privacy (review with your lawyer). */
export const legalBusiness = {
  responsibleName: "Shawn William Jenkins",
  tradingAs: "GUIRIFIT",
  nie: "Z1230235Q",
  venueName: "Gymnasio Vital",
  addressLine: "C. Maestro Lecuona, 3",
  locality: "Ronda",
  postalCode: "18004",
  city: "Granada",
  country: "Spain",
  /** Keep aligned with `siteData.email` / `siteData.phone`. */
  website: "https://www.guirifit.com",
  email: "info@guirifit.com",
  phone: "+34 746 055 787",
  insuranceProvider: "Orus",
  adultsOnlyMinAge: 18,
} as const;

export function formatLegalAddress(locale: "en" | "es"): string {
  const { venueName, addressLine, locality, postalCode, city } = legalBusiness;
  const countryLabel = locale === "es" ? "España" : "Spain";
  return `${venueName}, ${addressLine}, ${locality}, ${postalCode} ${city}, ${countryLabel}`;
}