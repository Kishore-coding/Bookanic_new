import { EnquiryForm } from "@/components/interactive/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { faqs } from "@/data/faqs";
import { contact, site } from "@/data/site";
import { delay } from "@/lib/css";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("contact");

const details = [
  { name: "Phone", ...contact.phone },
  { name: "Email", ...contact.email },
  { name: "Website", ...contact.website },
  { name: "Instagram", ...contact.instagram },
];

export default function ContactPage() {
  return (
    <>
      <PageHero page="contact" alignTop art={<EnquiryForm />}>
        <p className="serif mt-[22px] text-[20px] text-gold">{site.tagline}</p>
        <SplitHeading as="h1" className="" text="Let’s build better financial foundations" accent="together." />
        <p className="lede">
          Tell us about your business, the software you use and where you need support. Start with a books health
          check-up, or ask us anything.
        </p>
        <div className="contact-list">
          {details.map((d) => (
            <div key={d.name}>
              <small>{d.name}</small>
              <a href={d.href}>{d.label}</a>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="section white" id="faq">
        <div className="wrap max-w-[900px]">
          <div className="reveal center">
            <p className="eyebrow">Questions</p>
            <SplitHeading text="Frequently asked questions" />
          </div>
          <div className="mt-10 flex flex-col gap-2.5">
            {faqs.map((f, i) => (
              <details key={f.question} className="faq reveal" style={delay(i, 0.05)} open={i === 0}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </>
  );
}
