import type { Metadata } from "next";
import { TestimonialBook } from "@/components/interactive/TestimonialBook";
import { TestimonialWall } from "@/components/interactive/TestimonialWall";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { contact, contactHref } from "@/data/site";
import { hasTestimonials, testimonials } from "@/data/testimonials";
import { OVERSIGHT } from "@/data/wings";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata("testimonials"),
  /* Keep the page out of search results until it has something to show. */
  ...(!hasTestimonials && { robots: { index: false } }),
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero page="testimonials" art={hasTestimonials && <TestimonialBook items={testimonials} />}>
        <div className="center mt-[22px]">
          <p className="eyebrow">Client testimonials</p>
          <SplitHeading as="h1" className="" text="Every client has a story in the books." />
          <p className="lede">Hear from the businesses that trust us with their accounts.</p>
        </div>
      </PageHero>

      {hasTestimonials && (
        <section className="section overflow-hidden">
          <div className="wrap reveal">
            <SplitHeading className="h2 mt-0" text="More from our clients." />
            <p className="lede">Different businesses, different needs, one accounting team.</p>
          </div>
          <TestimonialWall items={testimonials} />
        </section>
      )}

      <section className="tm-cta" aria-label="Get started">
        <div className="wrap reveal">
          <SplitHeading className="h2 mt-0" text="Ready to write yours?" />
          <p className="mt-3 text-[17px]">Begin with a clear look at where your books stand today.</p>
          <div className="btn-row justify-center">
            <ButtonLink variant="navy" href={contactHref(OVERSIGHT)} arrow>
              Start your accounting health check-up
            </ButtonLink>
          </div>
          <a className="mt-5 inline-block font-semibold" href={contact.phone.href}>
            {contact.phone.label}
          </a>
        </div>
      </section>
    </>
  );
}
