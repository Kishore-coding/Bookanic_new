import type { Metadata, Viewport } from "next";
import { Inter, Lora, Montserrat } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Motion } from "@/components/motion/Motion";
import { JsonLd } from "@/components/ui/JsonLd";
import { contact, pages, site } from "@/data/site";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const lora = Lora({ variable: "--font-lora", subsets: ["latin"], style: "italic" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: pages.home.description,
};

export const viewport: Viewport = { themeColor: "#001B39" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${inter.variable} ${lora.variable}`}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <JsonLd
          data={{
            "@type": "Organization",
            name: site.name,
            slogan: site.tagline,
            description: pages.home.description,
            url: `${site.url}/`,
            logo: `${site.url}/images/logo.png`,
            email: contact.email.label,
            telephone: contact.phone.label,
            sameAs: [contact.instagram.href],
          }}
        />
      </body>
    </html>
  );
}
