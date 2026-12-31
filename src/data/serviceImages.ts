import type { ImageMetadata } from "astro";
import guirifitTraining from "@assets/guirifit-training.JPG";
import guirifitTrainingServices from "@assets/guirifit-training-services.JPG";
import personalTraining from "@assets/personal-training.JPG";
import outdoorTraining from "@assets/outdoor-training.jpeg";
import outdoorTrainingServices from "@assets/outdoor-training-services.jpeg";
import nutritionSupport from "@assets/nutrition-support.jpeg";
import community from "@assets/community.jpeg";
import onlineCoaching from "@assets/online-coaching.jpg";

function imageSrc(meta: ImageMetadata): string {
  return meta.src;
}

const personalTrainingSrc = imageSrc(personalTraining);

/** Shared card + services imagery by service slug. */
export const serviceImageBySlug = {
  guirifit: imageSrc(guirifitTraining),
  "personal-training": personalTrainingSrc,
  "group-training": personalTrainingSrc,
  "outdoor-training": imageSrc(outdoorTraining),
  "online-coaching": imageSrc(onlineCoaching),
  "nutrition-support": imageSrc(nutritionSupport),
  community: imageSrc(community),
} as const;

/** Services page only — wider crops until shared assets replace these. */
export const servicePageImageBySlug = {
  ...serviceImageBySlug,
  guirifit: imageSrc(guirifitTrainingServices),
  "outdoor-training": imageSrc(outdoorTrainingServices),
} as const;

export function getServicePageImage(slug: string): string {
  return (
    servicePageImageBySlug[slug as keyof typeof servicePageImageBySlug] ??
    serviceImageBySlug[slug as keyof typeof serviceImageBySlug] ??
    ""
  );
}

/** Same order as `features` in siteData. */
export const featureImagesInOrder = [
  serviceImageBySlug.guirifit,
  serviceImageBySlug["personal-training"],
  serviceImageBySlug["outdoor-training"],
  serviceImageBySlug["online-coaching"],
  serviceImageBySlug["nutrition-support"],
  serviceImageBySlug.community,
] as const;