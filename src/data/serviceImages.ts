import type { ImageMetadata } from "astro";
import guirifitTraining from "@assets/guirifit-training.JPG";
import personalAndSmallGroupTraining from "@assets/personal-and-small-group-training.JPG";
import outdoorTraining from "@assets/outdoor-training.jpeg";
import nutritionSupport from "@assets/nutrition-support.jpeg";
import community from "@assets/community.jpeg";
import onlineCoaching from "@assets/online-coaching.jpg";

function imageSrc(meta: ImageMetadata): string {
  return meta.src;
}

const personalAndSmallGroupSrc = imageSrc(personalAndSmallGroupTraining);

/** Shared card + services imagery by service slug. */
export const serviceImageBySlug = {
  guirifit: imageSrc(guirifitTraining),
  "personal-and-small-group-training": personalAndSmallGroupSrc,
  "personal-training": personalAndSmallGroupSrc,
  "group-training": personalAndSmallGroupSrc,
  "outdoor-training": imageSrc(outdoorTraining),
  "online-coaching": imageSrc(onlineCoaching),
  "nutrition-support": imageSrc(nutritionSupport),
  community: imageSrc(community),
} as const;

/** Same order as `features` in siteData. */
export const featureImagesInOrder = [
  serviceImageBySlug.guirifit,
  serviceImageBySlug["personal-and-small-group-training"],
  serviceImageBySlug["outdoor-training"],
  serviceImageBySlug["online-coaching"],
  serviceImageBySlug["nutrition-support"],
  serviceImageBySlug.community,
] as const;