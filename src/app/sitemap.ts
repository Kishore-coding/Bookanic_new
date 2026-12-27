import type { MetadataRoute } from "next";
import { pages, site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map(({ path }) => ({ url: `${site.url}${path}` }));
}
