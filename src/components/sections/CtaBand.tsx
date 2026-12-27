import { Spotlight } from "@/components/motion/Spotlight";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { contactHref, site } from "@/data/site";
import { OVERSIGHT } from "@/data/wings";

export function CtaBand({
  title = "Experience accounting that simply works.",
  text = "Start with a books health check-up, or tell us what you need. We’ll shape a practical scope around your priorities.",
  action = "Book a health check-up",
  need = OVERSIGHT,
}: {
  title?: string;
  text?: string;
  action?: string;
  /** Option to preselect in the enquiry form. */
  need?: string;
}) {
  return (
    <section className="section" aria-label="Get started">
      <div className="wrap">
        <div className="cta-band has-spot reveal-zoom">
          <Spotlight />
          <div className="flex-[1_1_480px] max-sm:basis-full">
            <p className="serif gold text-[19px]">{site.tagline}</p>
            <SplitHeading className="mt-2.5" text={title} />
            <p className="lede mt-3 text-white/80">{text}</p>
          </div>
          <div className="btn-row mt-0">
            <ButtonLink variant="gold" href={contactHref(need)} arrow>
              {action}
            </ButtonLink>
            <ButtonLink variant="ghost" href={contactHref()}>
              Talk to us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
