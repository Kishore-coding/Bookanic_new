import Image from "next/image";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { WingCards } from "@/components/sections/WingCards";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { aboutText, mission, values, vision } from "@/data/about";
import { delay } from "@/lib/css";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("about");

export default function AboutPage() {
  return (
    <>
      <PageHero
        page="about"
        art={
          <div className="art">
            <Image src="/images/about.svg" alt="" width={480} height={320} className="w-full" loading="eager" />
          </div>
        }
      >
        <p className="eyebrow mt-[22px]">About Bookanic</p>
        <SplitHeading as="h1" className="" text="An end-to-end accounting solutions company." />
        <p className="lede">
          From your first transaction to your final financial report, we handle every part of your accounting under one
          roof.
        </p>
      </PageHero>

      <section className="section">
        <div className="wrap split items-start">
          <div className="reveal">
            <p className="eyebrow">Who we are</p>
            <SplitHeading text="Accounting, people and technology, together." />
            <p className="lede">{aboutText}</p>
          </div>
          <div className="flex flex-col gap-[18px]">
            <div className="card lift reveal [--d:.1s]">
              <h3 className="eyebrow">Our vision</h3>
              <p className="serif mt-2.5 text-[20px] leading-normal text-navy">{vision}</p>
            </div>
            <div className="card dark lift reveal [--d:.2s]">
              <h3 className="eyebrow text-gold">Our mission</h3>
              <p className="mt-2.5 text-[16px] leading-[1.65]">{mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="reveal center">
            <p className="eyebrow">How we add value</p>
            <SplitHeading text="Record. Manage. Grow." />
          </div>
          <div className="cards g3 mt-l">
            {values.map((v, i) => {
              const dark = i === values.length - 1;
              return (
                <div key={v.name} className={`card lift reveal${dark ? " dark" : ""}`} style={delay(i, 0.1)}>
                  <p className={`eyebrow ${dark ? "text-gold" : ""}`}>
                    {v.name}
                  </p>
                  <h3 className="h3 mt-2.5">{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">Our five wings</p>
            <SplitHeading text="Everything your finance function needs." />
          </div>
          <WingCards />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
