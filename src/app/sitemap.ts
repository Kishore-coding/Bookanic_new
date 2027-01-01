import type { MetadataRoute } from "next";
import { pages, site } from "@/data/site";
import { hasTestimonials } from "@/data/testimonials";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages)
    .filter((page) => page !== pages.testimonials || hasTestimonials)
    .map(({ path }) => ({ url: `${site.url}${path}` }));
}
