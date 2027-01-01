import Image from "next/image";
import { Spotlight } from "@/components/motion/Spotlight";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { IconBadge } from "@/components/ui/Icon";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { comparison, guaranteeDays, hiringPartners, hiringReasons, hiringSteps } from "@/data/hiring";
import { contactHref } from "@/data/site";
import { HIRE } from "@/data/wings";
import { delay } from "@/lib/css";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("hiring");

export default function HiringPartnerPage() {
  return (
    <>
      <PageHero
        page="hiring"
        art={
          <div className="art">
            <Image src="/images/hiring.svg" alt="" width={480} height={320} className="w-full" loading="eager" />
          </div>
        }
      >
        <p className="eyebrow mt-[22px]">Your hiring partner</p>
        <SplitHeading as="h1" className="" text="Hire accountants who can already do the job." />
        <p className="lede">
          Accountants, screened by Bookanic’s senior team. Hire onto your own payroll, or have a dedicated accountant on ours.
          Either way, you get people tested on real accounting work.
        </p>
        <div className="btn-row">
          <ButtonLink variant="gold" href={contactHref(HIRE)} arrow>
            Start hiring
          </ButtonLink>
          <ButtonLink variant="ghost" href="#two-ways">
            Compare options
          </ButtonLink>
        </div>
      </PageHero>

      <section className="section" id="two-ways">
        <div className="wrap">
          <div className="reveal center">
            <p className="eyebrow">Two ways to hire</p>
            <SplitHeading text="On your payroll, or on ours." />
          </div>
          <div className="table-wrap mt-l reveal" role="region" aria-label="Compare both options" tabIndex={0}>
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Compare</span>
                  </th>
                  <th scope="col">Hire an Accountant</th>
                  <th scope="col">Dedicated Accountant</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.topic}>
                    <th scope="row">{row.topic}</th>
                    <td>{row.hire}</td>
                    <td>{row.dedicated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="swipe-hint">Swipe sideways to compare both options →</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap split items-start">
          <div className="reveal">
            <p className="eyebrow">How it works</p>
            <SplitHeading text="From job description to joining day." />
            <p className="lede">
              Accounting and finance roles only. Every candidate is tested by our in-house accounting team on real work,
              such as reconciliations, GST entries and month-end closing.
            </p>
            <div className="big-num mt-m reveal-zoom">
              <b>{guaranteeDays}</b>
              <span>
                <strong className="font-[family-name:var(--font-montserrat)]">Day replacement guarantee</strong>
                <br />
                <span className="text-white/75">at no extra cost. And you pay only when your candidate joins.</span>
              </span>
            </div>
          </div>
          <ol className="steps">
            {hiringSteps.map((s, i) => (
              <li key={s.title} className="reveal" style={delay(i)}>
                <span className="c">{i + 1}</span>
                <span>
                  <strong>{s.title}</strong>
                  <span className="t">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="reveal">
            <p className="eyebrow">Why hire through Bookanic</p>
            <SplitHeading text="Hiring, done by people who do the work." />
          </div>
          <div className="cards g4 mt-l">
            {hiringReasons.map((r, i) => (
              <div key={r.title} className="card lift reveal" style={delay(i)}>
                <IconBadge name={r.icon} className="text-gold-d" />
                <h3 className="h3 mt-[18px]">{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section navy has-spot">
        <Spotlight />
        <div className="wrap split">
          <div className="reveal">
            <p className="eyebrow">Become a hiring partner</p>
            <SplitHeading text="Partner with us for a steady line of trained accountants." />
            <p className="lede">
              Bookanic Academy trains accountants on real-time practice, leading accounting software and AI automation.
              Our best students join our own team; hiring partners get access to job-ready graduates through Hire an
              Accountant. Candidate profiles are shared only with their consent.
            </p>
            <div className="btn-row">
              <ButtonLink variant="gold" href={contactHref(HIRE)} arrow>
                Become a hiring partner
              </ButtonLink>
            </div>
          </div>
          <div className="cards reveal grid-cols-1 [--d:.1s]">
            {hiringPartners.map((p) => (
              <div key={p.title} className="card glass">
                <h3 className="h3">{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need an accountant you can trust?"
        text="Tell us about the role. We’ll send you a tested shortlist."
        action="Start hiring"
        need={HIRE}
      />
    </>
  );
}
