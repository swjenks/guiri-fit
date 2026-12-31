import type { Locale } from "../i18n/config";
import { localizedPath } from "../i18n/paths";
import { getPages } from "../i18n/pages";
import { getUi } from "../i18n/ui";
import * as EN from "./siteData";
import {
  localizeGuirifitTrainingPackages,
  localizeNutritionPackages,
  localizeOutdoorTrainingPackages,
  localizePersonalTrainingPackages,
} from "./locale/localizePricing";
import { spanishContent } from "./locale/spanishContent";
import { getContactLocations } from "./legalBusiness";

export type ContactInfoItem = (typeof EN.contactInfo)[number] & {
  locations?: ReturnType<typeof getContactLocations>;
};

function contactInfoWithLocations(
  contactInfo: typeof EN.contactInfo,
  locale: Locale,
): ContactInfoItem[] {
  return contactInfo.map((item) =>
    item.icon === "ri-map-pin-line"
      ? {
          ...item,
          link: null,
          locations: getContactLocations(locale),
        }
      : item,
  );
}

export type SiteContent = ReturnType<typeof getSiteContent>;

function buildServiceCta(
  locale: Locale,
  slug: string,
  whatsappUrl: string,
  ui: ReturnType<typeof getUi>,
) {
  if (slug === "community") {
    return {
      label: ui.joinWhatsApp,
      href: whatsappUrl || localizedPath(locale, "/contact"),
      external: Boolean(whatsappUrl),
    };
  }
  return {
    label: ui.getStarted,
    href: localizedPath(locale, "/contact"),
    external: false,
  };
}

export function getSiteContent(locale: Locale) {
  const ui = getUi(locale);
  const pages = getPages(locale);
  const contactHref = localizedPath(locale, "/contact");

  if (locale === "en") {
    return {
      ...EN,
      contactInfo: contactInfoWithLocations(EN.contactInfo, locale),
      locale,
      ui,
      pages,
      contactHref,
      pricingSectionCopy: {
        guirifit: {
          title: "GUIRIFIT",
          subtitle: "Max 6 per class • HIIT-style functional training",
        },
        personalTraining: {
          title: "Personal Training",
          subtitle:
            "1–4 people • Base rate €30/session for solo • Volume discounts up to 18% • Better results together",
        },
        outdoor: { title: "Outdoor Training (Seasonal)" },
        nutrition: { title: "Nutrition Support" },
        onlineCoaching: { title: "Online Coaching", tbd: "All options TBD" },
      },
      serviceCta: (slug: string, _variant?: "home" | "detail") =>
        buildServiceCta(locale, slug, EN.siteData.whatsappCommunityInviteUrl, ui),
      isServiceComingSoon: EN.isServiceComingSoon,
    };
  }

  const es = spanishContent;

  const features = es.features.map((feature, index) => ({
    ...feature,
    image: EN.features[index]?.image ?? feature.image,
    serviceSlug: EN.features[index]?.serviceSlug,
  }));

  const classes = es.classes.map((service) => ({
    ...service,
    image:
      EN.classes.find((item) => item.slug === service.slug)?.image ??
      service.image,
  }));

  return {
    ...EN,
    ...es,
    contactInfo: contactInfoWithLocations(es.contactInfo, locale),
    features,
    classes,
    locale,
    ui,
    pages,
    contactHref,
    guirifitTrainingPackages: localizeGuirifitTrainingPackages(
      locale,
      EN.guirifitTrainingPackages,
    ),
    personalTrainingPackages: localizePersonalTrainingPackages(
      locale,
      EN.personalTrainingPackages,
    ),
    outdoorTrainingPackages: localizeOutdoorTrainingPackages(
      locale,
      EN.outdoorTrainingPackages,
    ),
    nutritionSupportPackages: localizeNutritionPackages(
      locale,
      EN.nutritionSupportPackages,
    ),
    serviceCta: (slug: string, _variant?: "home" | "detail") =>
      buildServiceCta(locale, slug, EN.siteData.whatsappCommunityInviteUrl, ui),
    isServiceComingSoon: EN.isServiceComingSoon,
  };
}
