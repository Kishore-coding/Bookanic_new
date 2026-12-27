import type { Metadata } from "next";
import { Particles } from "@/components/motion/Particles";
import { Spotlight } from "@/components/motion/Spotlight";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { pages } from "@/data/site";

export const metadata: Metadata = { title: "Page not found – Bookanic" };

export default function NotFound() {
  return (
    <section className="page-hero has-spot">
      <Spotlight />
      <Particles />
      <div className="halo r1" aria-hidden="true" />
      <div className="halo r2" aria-hidden="true" />
      <div className="wrap">
        <div className="copy">
          <p className="eyebrow">Error 404</p>
          <SplitHeading as="h1" className="" text="This page doesn’t add up." />
          <p className="lede">The page you’re looking for has moved or never existed.</p>
          <div className="btn-row">
            <ButtonLink variant="gold" href="/" arrow>
              Back to home
            </ButtonLink>
            <ButtonLink variant="ghost" href={pages.contact.path}>
              Talk to us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
