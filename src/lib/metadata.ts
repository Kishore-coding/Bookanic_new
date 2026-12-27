import type { Metadata } from "next";
import { pages, site, type PageKey } from "@/data/site";

export function pageMetadata(key: PageKey): Metadata {
  const { title, description, path } = pages[key];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: path,
      images: [{ url: "/images/social.png", width: 1200, height: 630, alt: `${site.name} – ${site.tagline}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/images/social.png"] },
  };
}
