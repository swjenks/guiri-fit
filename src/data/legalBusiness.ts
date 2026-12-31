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
  /** Google Maps place (Vital centro de entrenamiento / Gymnasio Vital). */
  mapsPlaceUrl:
    "https://www.google.es/maps/place/Vital+centro+de+entrenamiento/@37.1674377,-3.6116505,15z/data=!4m6!3m5!1s0xd71fd0075949b29:0x2aadae22115cb6b9!8m2!3d37.1664883!4d-3.6030573!16s%2Fg%2F11y4n5rfpn?hl=es&entry=ttu",
  latitude: 37.1664883,
  longitude: -3.6030573,
  /** Spring / fall outdoor sessions — Parque Emilio Muñoz. */
  outdoorParkName: "Parque Emilio Muñoz",
  outdoorMapsPlaceUrl:
    "https://www.google.es/maps/place/Parque+Emilio+Mu%C3%B1oz/@37.1636317,-3.5986689,16.04z/data=!4m15!1m8!3m7!1s0xd71fc983fa52fed:0xbb16c454bcb3798c!2sC.+Maestro+Lecuona,+3,+Ronda,+18004+Granada!3b1!8m2!3d37.1664839!4d-3.6029076!16s%2Fg%2F11rg671lq3!3m5!1s0xd71fd0004f6a685:0xabc0346aa66ef6a3!8m2!3d37.1652483!4d-3.5961654!16s%2Fg%2F11zfhvq61p?hl=es&entry=ttu",
  /** Keep aligned with `siteData.email` / `siteData.phone`. */
  website: "https://www.guirifit.com",
  email: "info@guirifit.com",
  phone: "+34 746 055 787",
  insuranceProvider: "Orus",
  adultsOnlyMinAge: 18,
} as const;

export function getLegalAddressLines(locale: "en" | "es"): string[] {
  const { venueName, addressLine, locality, postalCode, city } = legalBusiness;
  const countryLabel = locale === "es" ? "España" : "Spain";
  const cityLine = `${postalCode} ${city} (${locality})`;
  return [venueName, addressLine, cityLine, countryLabel];
}

export function formatLegalAddress(locale: "en" | "es"): string {
  return getLegalAddressLines(locale).join(", ");
}

export type ContactLocation = {
  heading: string;
  lines: string[];
  mapsUrl: string;
};

/** Contact page: studio + seasonal outdoor park (labels differ from legal venue name). */
export function getContactLocations(locale: "en" | "es"): ContactLocation[] {
  const { addressLine, locality, postalCode, city, outdoorParkName } =
    legalBusiness;
  const countryLabel = locale === "es" ? "España" : "Spain";
  const cityLine = `${postalCode} ${city} (${locality})`;

  return [
    {
      heading: locale === "es" ? "Entrenamiento en estudio" : "Indoor Training",
      lines: [addressLine, cityLine, countryLabel],
      mapsUrl: legalBusiness.mapsPlaceUrl,
    },
    {
      heading:
        locale === "es" ? "Entrenamiento al aire libre" : "Outdoor Training",
      lines: [outdoorParkName, cityLine, countryLabel],
      mapsUrl: legalBusiness.outdoorMapsPlaceUrl,
    },
  ];
}