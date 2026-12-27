import Link from "next/link";
import type { ReactNode } from "react";
import { Particles } from "@/components/motion/Particles";
import { Spotlight } from "@/components/motion/Spotlight";
import { JsonLd } from "@/components/ui/JsonLd";
import { pages, site, type PageKey } from "@/data/site";

/** Navy banner at the top of every page except home. `art` sits beside the text. */
export function PageHero({
  page,
  alignTop = false,
  art,
  children,
}: {
  page: PageKey;
  alignTop?: boolean;
  art?: ReactNode;
  children: ReactNode;
}) {
  const { label, path } = pages[page];
  return (
    <section className="page-hero has-spot">
      <Spotlight />
      <Particles />
      <div className="halo r1" aria-hidden="true" />
      <div className="halo r2" aria-hidden="true" />
      <div className={`wrap${alignTop ? " items-start" : ""}`}>
        <div className="copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; <span aria-current="page">{label}</span>
          </nav>
          {children}
        </div>
        {art}
      </div>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: label, item: `${site.url}${path}` },
          ],
        }}
      />
    </section>
  );
}
