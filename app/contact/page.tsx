import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { Card, CardIcon } from "@/components/ui/Card";
import { SITE_URL, ORGANIZATION_ID, WEBSITE_ID, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { MessageCircle, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

/** Building geocodes reliably by name — used for both the embedded map and the directions link. */
const OFFICE_MAPS_QUERY = "Golden I, Techzone 4, Greater Noida West, Uttar Pradesh 201318";
const OFFICE_MAP_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(OFFICE_MAPS_QUERY)}&output=embed`;
const OFFICE_MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(OFFICE_MAPS_QUERY)}`;

export const metadata: Metadata = buildMetadata({
  title: "Contact VectorWave Technologies | Get in Touch",
  description:
    "Reach our team via live chat, email, or phone - Monday to Friday, 9:30 AM to 6:30 PM IST for tailored digital solutions.",
  path: "/contact",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#webpage`,
      url: `${SITE_URL}/contact`,
      name: "Contact VectorWave Technologies",
      description:
        "Get in touch with VectorWave Technologies for ERP, CRM, automation, custom development and digital transformation solutions.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      inLanguage: "en",
    },
    breadcrumbSchema(`${SITE_URL}/contact#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Contact", item: `${SITE_URL}/contact` },
    ]),
  ],
};

const contactMethods = [
  {
    icon: MessageCircle,
    title: "Live Chat Support",
    desc: "Speak to a representative from Monday to Friday, 9:30 AM - 6:30 PM (IST).",
    action: "Start chat",
  },
  {
    icon: Mail,
    title: "Email Support",
    desc: "Send us a message at admin@vectorwavetechnologies.com. We'll get back to you within 24 hours.",
    action: "Send email",
    href: "mailto:admin@vectorwavetechnologies.com",
  },
  {
    icon: Phone,
    title: "Phone Support",
    desc: "Call us Monday to Friday, 9:30 AM - 6:30 PM IST to speak directly with our team.",
    action: "Call +91-8791810555",
    href: "tel:+918791810555",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd} />
      <main className="flex-1">
        <section className="bg-surface-alt px-4 py-20 text-center sm:px-6 sm:py-24">
          <Reveal className="mx-auto max-w-3xl">
            <span className="section-eyebrow section-eyebrow--light">Contact us</span>
            <h1 className="type-h1 mx-auto mt-6 max-w-2xl text-ink">
              Powering intelligent business flow
            </h1>
            <p className="type-lead mx-auto mt-6 max-w-2xl text-ink-muted">
              Connect with our experts to get customized, high-impact digital
              solutions tailored to help your business scale efficiently.
            </p>
          </Reveal>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {contactMethods.map((m, i) => (
                <Reveal key={m.title} delay={i * 60} className="h-full">
                  <Card align="center">
                    <CardIcon>
                      <m.icon size={20} />
                    </CardIcon>
                    <h2 className="type-card mb-2 text-ink">{m.title}</h2>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-ink-muted">{m.desc}</p>
                    <a
                      href={m.href ?? "#"}
                      className="text-sm font-semibold text-primary transition-colors duration-200 hover:text-link-deep"
                    >
                      {m.action} &rarr;
                    </a>
                  </Card>
                </Reveal>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
              <Reveal>
                <ContactForm />
              </Reveal>
              <Reveal delay={100}>
                <div className="card h-full bg-surface-alt p-6 sm:p-8 lg:p-10">
                  <h2 className="type-h3 mb-6 text-ink">
                    Our office location
                  </h2>
                  <div className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-muted">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                    <span>
                      GOLDEN-I, Office No 1034-1035, 10th Floor, Tower 3, Plot
                      No 11, Sector-Techzone IV, Greater Noida (West), Uttar
                      Pradesh 201318, India
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-[15px] text-ink-muted">
                    <Mail size={18} className="shrink-0 text-primary" />
                    <a
                      href="mailto:admin@vectorwavetechnologies.com"
                      className="transition-colors duration-200 hover:text-primary"
                    >
                      admin@vectorwavetechnologies.com
                    </a>
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-[15px] text-ink-muted">
                    <Phone size={18} className="shrink-0 text-primary" />
                    <a
                      href="tel:+918791810555"
                      className="transition-colors duration-200 hover:text-primary"
                    >
                      +91-8791810555
                    </a>
                  </div>

                  <div className="mt-7 overflow-hidden rounded-2xl border border-border">
                    <iframe
                      src={OFFICE_MAP_EMBED_SRC}
                      title="VectorWave Technologies office location on Google Maps"
                      className="block h-56 w-full border-0 sm:h-64"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                  <a
                    href={OFFICE_MAP_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-text mt-4 inline-flex items-center text-sm"
                  >
                    Get directions
                    <ArrowRight size={13} />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
