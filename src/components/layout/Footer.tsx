import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { contact, pages, site } from "@/data/site";
import { wings } from "@/data/wings";

const company = [
  { label: "Home", href: pages.home.path },
  { label: "About", href: pages.about.path },
  { label: "Industries", href: pages.industries.path },
  { label: "Software we handle", href: pages.software.path },
  { label: "Contact", href: pages.contact.path },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <Image
            className="h-12 w-auto"
            src="/images/logo.png"
            alt={`${site.name} – ${site.tagline}`}
            width={200}
            height={48}
          />
          <p className="mt-4 max-w-[320px] text-[14.5px] leading-[1.6]">{site.summary}</p>
        </div>
        <div>
          <h2 className="foot-title">Company</h2>
          <ul>
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="foot-title">Services</h2>
          <ul>
            {wings.map((w) => (
              <li key={w.href}>
                <Link href={w.href}>{w.footer}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="foot-title">Contact</h2>
          <ul>
            <li>
              <a href={contact.phone.href}>{contact.phone.label}</a>
            </li>
            <li className="mt-1 flex items-center gap-5">
              <a href={contact.email.href} title={contact.email.label}>
                <Icon name="mail" className="size-8 text-gold transition-colors hover:text-white" />
                <span className="sr-only">Email: {contact.email.label}</span>
              </a>
              <a href={contact.instagram.href} title={`Instagram: ${contact.instagram.label}`}>
                <Icon name="instagram" className="size-8 text-gold transition-colors hover:text-white" />
                <span className="sr-only">Instagram: {contact.instagram.label}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>{site.copyright}</span>
        <span className="serif">{site.tagline}</span>
      </div>
    </footer>
  );
}
