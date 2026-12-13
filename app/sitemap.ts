import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/games/",
    "/games/stillness-below/",
    "/studio/",
    "/media/",
    "/press/",
    "/contact/",
    "/privacy/",
    "/news/",
    "/careers/",
  ].map((path) => ({ url: site.url + path }));
}
