import { CtaBand } from "@/components/sections/CtaBand";
import { Orbit } from "@/components/sections/Orbit";
import { PageHero } from "@/components/sections/PageHero";
import { SoftwareTicker } from "@/components/sections/Ticker";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { IconBadge } from "@/components/ui/Icon";
import { PlatformMark } from "@/components/ui/PlatformMark";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { platforms, platformServices } from "@/data/platforms";
import { academyTracks } from "@/data/services";
import { softwareSolutions } from "@/data/software";
import { delay } from "@/lib/css";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("software");

export default function SoftwarePage() {
  return (
    <>
      <PageHero
        page="software"
        art={
          <div className="contents" aria-hidden="true">
            <Orbit
              wide
              items={platforms.map((p) => (
                <span key={p.name} className="logo-dot">
                  <PlatformMark platform={p} size="dot" />
                </span>
              ))}
            />
          </div>
        }
      >
        <p className="eyebrow mt-[22px]">Software we handle</p>
        <SplitHeading as="h1" className="" text="Your software, your way." />
        <p className="lede">
          We work in the platform you already use. And when it’s time to choose, fix or move software, we make the change
          smooth and accurate.
        </p>
        <div className="btn-row">
          <ButtonLink variant="gold" href="#platforms">
            See platforms
          </ButtonLink>
          <ButtonLink variant="ghost" href="#what-we-do">
            What we do
          </ButtonLink>
        </div>
      </PageHero>

      <SoftwareTicker />

      <section className="section" id="platforms">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">{platforms.length} platforms</p>
            <SplitHeading text="Platforms we work in every day." />
            <p className="lede">
              Bookkeeping, reporting and compliance in your software, plus setup, migration and training at Bookanic
              Academy.
            </p>
          </div>
          <div className="cards g3 mt-l">
            {platforms.map((p, i) => (
              <div key={p.name} className="card lift sw reveal" style={delay(i % 3)}>
                <div className="top">
                  <PlatformMark platform={p} size="tile" />
                  <div>
                    <p className="type mt-0 text-[12px] leading-normal text-gold-d">{p.type}</p>
                    <h3>{p.name}</h3>
                  </div>
                </div>
                <p className="mt-0">{p.description}</p>
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {platformServices.map((s) => (
                    <span key={s} className="pill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section white" id="what-we-do">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">Accounting software &amp; technology solutions</p>
            <SplitHeading text="Choose it. Fix it. Move it. Automate it." />
          </div>
          <div className="cards g4 mt-l">
            {softwareSolutions.map((s, i) => (
              <div key={s.title} className="card lift reveal" style={delay(i)}>
                <IconBadge name={s.icon} className="text-gold-d" />
                <h3 className="h3 mt-[18px]">{s.title}</h3>
                <p className="mt-1 text-[13px] font-semibold text-gold-d">{s.subtitle}</p>
                <p>{s.text}</p>
                <p className="svc-line">{s.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="reveal">
            <p className="eyebrow">Learn it at Bookanic Academy</p>
            <SplitHeading text="Train your team on the software you use." />
            <p className="lede">
              Hands-on courses on every platform above, with an AI and automation module, taught by practising
              accountants. Corporate batches available for finance teams in India.
            </p>
            <div className="btn-row">
              <ButtonLink variant="navy" href="/services/#academy" arrow>
                Explore the Academy
              </ButtonLink>
            </div>
          </div>
          <div className="cards reveal grid-cols-1 [--d:.1s]">
            {academyTracks.map((t, i) => {
              const dark = i === academyTracks.length - 1;
              return (
                <div key={t.name} className={`card${dark ? " dark" : ""}`}>
                  <h3 className={`eyebrow ${dark ? "text-gold" : ""}`}>{t.name}</h3>
                  <p className={`mt-1.5 font-semibold ${dark ? "text-white" : "text-navy"}`}>
                    {t.software.join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Using one of these platforms?"
        text="Tell us your software and what’s slowing you down. We’ll handle the books, the setup or the move."
      />
    </>
  );
}
