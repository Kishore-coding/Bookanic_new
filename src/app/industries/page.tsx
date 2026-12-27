import Image from "next/image";
import { CtaBand } from "@/components/sections/CtaBand";
import { IndustryCard } from "@/components/sections/IndustryCard";
import { PageHero } from "@/components/sections/PageHero";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { industries } from "@/data/industries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("industries");

const collage = ["it-ites", "healthcare", "retail", "hospitality"];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        page="industries"
        art={
          <div className="collage">
            {collage.map((id) => (
              <Image key={id} src={`/images/${id}.svg`} alt="" width={480} height={320} loading="eager" />
            ))}
          </div>
        }
      >
        <p className="eyebrow mt-[22px]">Industries we serve</p>
        <SplitHeading as="h1" className="" text="Built around how your industry runs." />
        <p className="lede">
          Every industry runs differently, so we shape our bookkeeping, oversight and reporting around your sector’s
          transactions, compliance and reporting needs.
        </p>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">{industries.length} industries</p>
            <SplitHeading text="Where we help, and how we start." />
            <p className="lede">
              Each industry has its own way in. Here’s where we usually begin, and how we grow with you.
            </p>
          </div>
          <div className="cards g3 mt-l">
            {industries.map((x, i) => (
              <IndustryCard key={x.id} industry={x} index={i} detailed />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Don’t see your industry?"
        text="Tell us how your business runs. If it has transactions, we can bring order and clarity to them."
      />
    </>
  );
}
