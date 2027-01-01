import Image from "next/image";
import Link from "next/link";
import { ServiceTabs } from "@/components/interactive/ServiceTabs";
import { Rotator } from "@/components/motion/Rotator";
import { Spotlight } from "@/components/motion/Spotlight";
import { CtaBand } from "@/components/sections/CtaBand";
import { Orbit } from "@/components/sections/Orbit";
import { PageHero } from "@/components/sections/PageHero";
import { Ticker } from "@/components/sections/Ticker";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CheckList } from "@/components/ui/CheckList";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { allServices, complianceRegions } from "@/data/cloudServices";
import { guaranteeDays } from "@/data/hiring";
import {
  academyFeatures,
  academyPath,
  academyTracks,
  continuity,
  dedicatedOptions,
  oversightPlans,
  recordManageGrow,
  rotatingWords,
} from "@/data/services";
import { contactHref, pages } from "@/data/site";
import { wings } from "@/data/wings";
import { delay, pad2, vars } from "@/lib/css";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("services");

const stats = [
  { value: allServices.length, label: "cloud accounting services" },
  { value: wings.length, label: "business wings" },
  { value: complianceRegions.length, label: "compliance regions" },
  { value: guaranteeDays, label: "day hiring guarantee" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        page="services"
        art={
          <nav className="contents" aria-label="Our five wings">
            <Orbit
              items={wings.map((w, i) => (
                <Link key={w.name} href={w.href}>
                  <b>{pad2(i + 1)}</b>
                  {w.orbit}
                </Link>
              ))}
            />
          </nav>
        }
      >
        <p className="eyebrow mt-[22px]">Our services</p>
        <h1>
          Five ways we support your <br />
          <span className="sr-only">finance function.</span>
          <Rotator words={rotatingWords} />
        </h1>
        <p className="lede">
          Cloud accounting and compliance, books review, dedicated accountants, hiring and training: pick one, or
          combine them into ongoing support.
        </p>
        <div className="btn-row">
          <ButtonLink variant="gold" href="#cloud" arrow>
            Explore services
          </ButtonLink>
          <ButtonLink variant="ghost" href={contactHref()}>
            Talk to us
          </ButtonLink>
        </div>
        <div className="hero-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <b data-count={s.value}>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </PageHero>

      <Ticker gold label="All our services" items={allServices.map((s) => s.title)} />

      <section className="section white" id="cloud">
        <div className="wrap">
          <div className="head-row reveal">
            <div>
              <p className="eyebrow">Wing 01 · Cloud Accounting &amp; Compliance</p>
              <SplitHeading text="Beyond bookkeeping. Towards better business decisions." />
              <p className="lede">
                We handle your accounting in the cloud from start to finish, in the software you already use. Where
                local law requires a registered agent to file, we work with licensed partners in that country.
              </p>
            </div>
          </div>
          <div className="rmg-line reveal">
            <svg className="track" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1000 6">
              <line x1="28" y1="3" x2="972" y2="3" />
            </svg>
            {recordManageGrow.map((s) => (
              <div key={s.name} className="rmg-step">
                <span className="bubble" aria-hidden="true">
                  {s.name[0]}
                </span>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <ServiceTabs />
          <div className="countries">
            <span className="eyebrow text-[12.5px]">Compliance support for</span>
            {complianceRegions.map((r) => (
              <span key={r}>{r}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="oversight">
        <div className="wrap">
          <div className="head-row reveal">
            <div>
              <p className="eyebrow">Wing 02 · Books Review &amp; Finance Oversight</p>
              <SplitHeading text="You keep your accountant. We check the work every month." />
            </div>
            <p className="lede mt-0 flex-[1_1_420px]">
              Many businesses have an accountant but no one senior to check the work. Our accounting health check-up
              catches mistakes early, protects you from penalties and gives you finance-manager oversight without a
              full-time salary. Overseas, it works as a fractional controller.
            </p>
          </div>
          <div className="cards g3 mt-l items-stretch">
            {oversightPlans.map((p, i) => {
              const dark = p.style === "dark";
              const start = p.style === "start";
              const look = dark ? "dark shimmer" : start ? "glow-border" : "";
              return (
                <div key={p.name} className={`card lift reveal flex flex-col ${look}`} style={delay(i, 0.1)}>
                  {dark && <span className="sh" aria-hidden="true" />}
                  {start && (
                    <span className="pill absolute top-[-15px] left-6 bg-gold font-bold">Start here</span>
                  )}
                  <p
                    className={`eyebrow ${start ? "mt-1.5" : ""} ${dark ? "text-gold" : ""}`}
                  >
                    {p.label}
                  </p>
                  <h3 className="mt-1.5 text-[26px] font-extrabold">{p.name}</h3>
                  <p>{p.text}</p>
                  <CheckList items={p.points} />
                  <p className="small mt-auto pt-5">
                    <strong className={dark ? "text-white" : "text-navy"}>Best for:</strong> {p.bestFor}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section navy has-spot" id="dedicated">
        <Spotlight />
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">Wing 03 · Dedicated Accountant</p>
            <SplitHeading
              className="h2 max-w-[820px]"
              text="A full-time accountant, on our payroll, working your hours."
            />
            <p className="serif mt-4 text-[21px] text-gold-l">
              Onsite in India. Remote across the world. Always dedicated to you.
            </p>
            <p className="lede">
              We select, employ and manage your accountant, matched to your software and industry. Salary, PF, ESI,
              leave and compliance are handled by us, for one predictable monthly fee per accountant.
            </p>
          </div>
          <div className="cards g3 mt-l">
            {dedicatedOptions.map((o, i) => (
              <div
                key={o.title}
                className={`card lift reveal ${o.highlight ? "gold" : "glass"}`}
                style={delay(i % 3, 0.1)}
              >
                <h3 className="h3">{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
          <div className="flow reveal">
            <div className="flow-top">
              <p className="small text-white/75">Who’s handling your books right now:</p>
              <span className="who-cycle" aria-hidden="true">
                {continuity.map((who) => (
                  <span key={who}>{who}</span>
                ))}
              </span>
            </div>
            <div className="belt" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <span key={k} className="doc" style={vars({ "--k": k })} />
              ))}
            </div>
            <p className="serif mt-3.5 text-[19px] text-gold-l">Your books keep moving, whoever is on the team.</p>
          </div>
        </div>
      </section>

      <section className="section white" id="hire">
        <div className="wrap split">
          <div className="reveal-l">
            <Image
              className="rounded-3xl shadow-[var(--shadow)]"
              src="/images/hiring.svg"
              alt=""
              width={480}
              height={320}
            />
          </div>
          <div className="reveal">
            <p className="eyebrow">Wing 04 · Hire an Accountant</p>
            <SplitHeading text="Accountants, screened by Bookanic’s senior team." />
            <p className="lede">
              Accounting and finance roles only, tested on real work, with a {guaranteeDays}-day replacement guarantee.
              You pay only when your candidate joins.
            </p>
            <div className="btn-row">
              <ButtonLink variant="navy" href={pages.hiring.path} arrow>
                Visit Hiring Partner
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="academy">
        <div className="wrap">
          <div className="head-row reveal">
            <div>
              <p className="eyebrow">Wing 05 · Bookanic Academy · India</p>
              <SplitHeading text="Learn on real books. Get hired by real employers." />
            </div>
            <p className="lede mt-0 flex-[1_1_380px]">
              Practical accounting, software and AI automation training, taught by working accountants. Students practise
              on realistic sample data, never on client books, so client data stays confidential.
            </p>
          </div>
          <div className="cards g3 mt-l">
            {academyTracks.map((t, i) => (
              <div key={t.name} className="card lift reveal" style={delay(i, 0.1)}>
                <p className="eyebrow">Track</p>
                <h3 className="mt-1.5 text-[21px] font-extrabold">{t.name}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.software.map((s) => (
                    <span key={s} className="pill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="cards g4 mt-[18px]">
            {academyFeatures.map((f, i) => (
              <div key={f.title} className="card dark lift reveal" style={delay(i)}>
                <h3 className="h3 text-gold">{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div className="path-bars reveal">
            {academyPath.map((p, i) => (
              <div key={p.name} className="pbar">
                <b>
                  {i + 1} · {p.name}
                </b>
                <div className="bar">
                  <i style={vars({ "--d": `${0.1 + i * 0.6}s` })} />
                </div>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <p className="small mt-[22px]">
            <strong className="text-navy">For:</strong> college students, fresh graduates, working accountants,
            career switchers and company finance teams.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
