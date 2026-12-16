import { site, whatsappUrl } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { WhatsappIcon } from "@/components/ui/Icons";
import { ContactForm } from "./ContactForm";
import { Magnetic } from "@/components/ui/Magnetic";

/** CONTACT: form on the right, direct contact options on the left. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="contact-title"
          index="07"
          eyebrow="Contact"
          title="Let's work together."
          intro="Tell me a little about your project. You'll get a reply, a clear plan and a fixed quote."
        />

        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="space-y-10 lg:col-span-4">
            <div>
              <p className="label mb-3 text-muted">Fastest reply</p>
              <Magnetic>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-ink hover:bg-ink hover:text-bg"
                >
                  <WhatsappIcon /> Chat on WhatsApp
                </a>
              </Magnetic>
            </div>
            <div>
              <p className="label mb-3 text-muted">Call or WhatsApp</p>
              <a
                href={`tel:+${site.contact.whatsapp}`}
                className="font-display text-2xl font-semibold tracking-[-0.03em] underline decoration-line decoration-1 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
              >
                {site.contact.phone}
              </a>
            </div>
            <div>
              <p className="label mb-3 text-muted">Email</p>
              <a
                href={`mailto:${site.contact.email}`}
                className="break-all font-display text-2xl font-semibold tracking-[-0.03em] underline decoration-line decoration-1 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
              >
                {site.contact.email}
              </a>
            </div>
            <div>
              <p className="label mb-3 text-muted">Elsewhere</p>
              <SocialLinks />
            </div>
            <div>
              <p className="label mb-3 text-muted">Show prices in</p>
              <CurrencyToggle />
            </div>
            <p className="label leading-relaxed text-muted">
              {site.locationLine}
              <br />
              Working in English, Malayalam & Hindi.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
