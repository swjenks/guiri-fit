import type { ImageMetadata } from "astro";
import personalTraining from "@assets/personal-training.JPG";
import groupTraining from "@assets/group-training.JPG";
import outdoorTraining from "@assets/outdoor-training.jpeg";
import nutritionSupport from "@assets/nutrition-support.jpeg";
import community from "@assets/community.jpeg";
import onlineCoaching from "@assets/photo-1600585154340-be6161a56a0c.jpg";

function imageSrc(meta: ImageMetadata): string {
  return meta.src;
}

/** Shared card + services imagery by service slug (online coaching still placeholder). */
export const serviceImageBySlug = {
  "personal-training": imageSrc(personalTraining),
  "group-training": imageSrc(groupTraining),
  "outdoor-training": imageSrc(outdoorTraining),
  "online-coaching": imageSrc(onlineCoaching),
  "nutrition-support": imageSrc(nutritionSupport),
  community: imageSrc(community),
} as const;

/** Same order as `features` / `classes` in siteData. */
export const featureImagesInOrder = [
  serviceImageBySlug["personal-training"],
  serviceImageBySlug["group-training"],
  serviceImageBySlug["outdoor-training"],
  serviceImageBySlug["online-coaching"],
  serviceImageBySlug["nutrition-support"],
  serviceImageBySlug.community,
] as const;