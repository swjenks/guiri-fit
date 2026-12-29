/// <reference types="astro/client" />

declare module "*.JPG" {
  import type { ImageMetadata } from "astro";
  const metadata: ImageMetadata;
  export default metadata;
}
