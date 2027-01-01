import Image from "next/image";
import { FindYourFit } from "@/components/interactive/FindYourFit";
import { Particles } from "@/components/motion/Particles";
import { Spotlight } from "@/components/motion/Spotlight";
import { CtaBand } from "@/components/sections/CtaBand";
import { IndustryCard } from "@/components/sections/IndustryCard";
import { SoftwareTicker } from "@/components/sections/Ticker";
import { WingCards } from "@/components/sections/WingCards";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { IconBadge } from "@/components/ui/Icon";
import { PlatformMark } from "@/components/ui/PlatformMark";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { aboutText } from "@/data/about";
import { allServices } from "@/data/cloudServices";
import { guaranteeDays } from "@/data/hiring";
import { hero, monthlyClose, why } from "@/data/home";
import { industries } from "@/data/industries";
import { platforms } from "@/data/platforms";
import { contactHref, pages, site } from "@/data/site";
import { OVERSIGHT, wings } from "@/data/wings";
import { delay, vars } from "@/lib/css";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("home");

const stats = [
  { value: wings.length, label: "business wings, one partner" },
  { value: allServices.length, label: "cloud accounting services" },
  { value: platforms.length, label: "accounting platforms we work in" },
  { value: industries.length, label: "industries served" },
];

const illustration = "rounded-3xl shadow-[var(--shadow)]";

export default function HomePage() {
  return (
    <>
      <section className="hero has-spot">
        <Spotlight />
        <Particles />
        <div className="halo r1" aria-hidden="true" />
        <div className="halo r2" aria-hidden="true" />
        <div className="halo r3" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="serif tagline">{site.tagline}</p>
            <h1>
              {hero.headline.map((line) => (
                <span key={line} className="line">
                  {line}{" "}
                </span>
              ))}
              <span className="line gold">{hero.headlineAccent}</span>
            </h1>
            <p className="lede">{hero.text}</p>
            <div className="btn-row">
              <ButtonLink variant="gold" href={contactHref(OVERSIGHT)} arrow>
                Book a books health check-up
              </ButtonLink>
              <ButtonLink variant="ghost" href={pages.services.path}>
                Explore our services
              </ButtonLink>
            </div>
            <div className="ticks">
              {hero.ticks.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div
              className="month-card"
              role="img"
              aria-label="Example of a month handled by Bookanic: transactions recorded, accounts reconciled, invoices followed up, payments awaiting your approval, GST or VAT filed and the management report shared"
            >
              <div className="top">
                <span className="ttl">Your month, handled</span>
                <span className="tag">Monthly close</span>
              </div>
              <div className="mt-3.5">
                {monthlyClose.map((row, i) => (
                  <div key={row.task} className="mrow" style={vars({ "--i": i })}>
                    <span className="l">
                      <span className="dot" />
                      {row.task}
                    </span>
                    <span className={`chip ${row.tone}`}>{row.status}</span>
                  </div>
                ))}
              </div>
              <div className="rmg">
                <div className="bg-[#F3EFE5]">
                  <b>RECORD</b>
                  <span>Accurate records</span>
                </div>
                <div className="bg-[#E3E9F1]">
                  <b>MANAGE</b>
                  <span>Smooth operations</span>
                </div>
                <div className="g">
                  <b>GROW</b>
                  <span>Insights to grow</span>
                </div>
              </div>
            </div>
            <div className="float-badge">{hero.badge}</div>
          </div>
        </div>
      </section>

      <SoftwareTicker />

      <section className="section py-[72px]" aria-label="Bookanic at a glance">
        <div className="wrap stats">
          {stats.map((s, i) => (
            <div key={s.label} className="stat reveal" style={delay(i)}>
              <b>
                <span data-count={s.value}>{s.value}</span>
              </b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div className="reveal-l">
            <Image className={illustration} src="/images/about.svg" alt="" width={480} height={320} />
          </div>
          <div className="reveal">
            <p className="eyebrow">About Bookanic</p>
            <SplitHeading text="An end-to-end accounting solutions company." />
            <p className="lede">{aboutText}</p>
            <div className="btn-row">
              <ButtonLink variant="navy" href={pages.about.path} arrow>
                More about us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">Our services</p>
            <SplitHeading className="h2 max-w-[760px]" text="Five ways we support your finance function." />
            <p className="lede">
              Whether you need your books run for you, checked for you, staffed for you or learned by your team, there’s
              a Bookanic wing built for it.
            </p>
          </div>
          <WingCards />
        </div>
      </section>

      <section className="section white" id="fit">
        <div className="wrap split items-stretch">
          <FindYourFit />
        </div>
      </section>

      <section className="section navy has-spot" id="why">
        <Spotlight />
        <Particles />
        <div className="halo r1 top-auto right-auto bottom-[-380px] left-[-300px]" aria-hidden="true" />
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">Why Bookanic</p>
            <SplitHeading
              className="h2 max-w-[900px]"
              text="Allow us to give you a premium experience you’ll never want to leave."
            />
            <p className="why-quote mt-[22px]">
              Once your books run on time, every time, with people who truly know your business, there’s no going back.
            </p>
          </div>
          <div className="cards g3 mt-l">
            {why.map((w, i) => (
              <div key={w.title} className="card glass lift why-card reveal" style={delay(i % 3, 0.1)}>
                <IconBadge name={w.icon} />
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
          <div className="promise reveal-zoom">
            <p>Experience it once, and you’ll wish you’d found us sooner.</p>
            <ButtonLink variant="navy" href={contactHref()} arrow>
              Start your experience
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head-row reveal">
            <div>
              <p className="eyebrow">Industries we serve</p>
              <SplitHeading text="Built around how your industry runs." />
            </div>
            <ButtonLink variant="line" href={pages.industries.path} arrow>
              See all {industries.length} industries
            </ButtonLink>
          </div>
          <div className="cards g3 mt-l">
            {industries
              .filter((x) => x.featured)
              .sort((a, b) => a.featured! - b.featured!)
              .map((x, i) => (
                <IndustryCard key={x.id} industry={x} index={i} />
              ))}
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div className="reveal">
            <p className="eyebrow">Software we handle</p>
            <SplitHeading text="Your software. Our expertise." />
            <p className="lede">
              We work in the platform you already use. Choosing, fixing or moving software? Find My Fit, Fix My Setup
              and Software Migration have you covered.
            </p>
            <div className="btn-row">
              <ButtonLink variant="navy" href={pages.software.path} arrow>
                See software we handle
              </ButtonLink>
            </div>
          </div>
          <div className="sw-mini reveal [--d:.1s]">
            {platforms.map((p) => (
              <span key={p.name}>
                <PlatformMark platform={p} size="mini" />
                {p.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="reveal-l">
            <Image className={illustration} src="/images/hiring.svg" alt="" width={480} height={320} />
          </div>
          <div className="reveal">
            <p className="eyebrow">Hiring partner</p>
            <SplitHeading text="Accountants, screened by Bookanic’s senior team." />
            <p className="lede">
              Every candidate is tested by our in-house accounting team on real work. Hire them onto your payroll with a{" "}
              {guaranteeDays}-day replacement guarantee, or have a dedicated accountant on ours.
            </p>
            <div className="btn-row">
              <ButtonLink variant="navy" href={pages.hiring.path} arrow>
                Become a hiring partner
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
