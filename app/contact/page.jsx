import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactFormClient from "@/components/filters/ContactFormClient";
import { CONTACT_INFO } from "@/data/pages";

export const metadata = {
  title: "Contact Us",
  description:
    "Reach Odisha Vacations Services Pvt. Ltd. offices in Chandrasekharpur and Patia, Bhubaneswar, or call +91 93383 82999 / +0674 2727999.",
};

export default function ContactPage() {
  const hq = CONTACT_INFO.headquarters;

  return (
    <div>
      <PageHero
        eyebrow={CONTACT_INFO.eyebrow}
        title={CONTACT_INFO.title}
        subtitle={CONTACT_INFO.subtitle}
        image={CONTACT_INFO.heroImage}
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Contact Us" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-tourism grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Office Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-border-warm bg-surface-warm p-6 space-y-5">
              <h2 className="border-b border-border-warm pb-3 font-serif text-2xl font-bold text-foreground">
                {hq.name}
              </h2>

              <div className="space-y-4 text-sm">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                  <span>{hq.address}</span>
                </p>
                {hq.corporateAddress ? (
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary" />
                    <span>{hq.corporateAddress}</span>
                  </p>
                ) : null}
                <p className="flex items-center gap-3 font-semibold text-brand-secondary">
                  <Phone className="h-4 w-4 shrink-0 text-brand-primary" />
                  <a href={`tel:${hq.helpline.replace(/\s+/g, "")}`} className="hover:text-brand-primary">
                    Mobile: {hq.helpline}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-brand-secondary" />
                  <a href={`tel:${hq.phone.replace(/\s+/g, "")}`} className="hover:text-brand-primary">
                    Landline: {hq.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-brand-secondary" />
                  <a href={`mailto:${hq.email}`} className="hover:text-brand-primary">
                    {hq.email}
                  </a>
                </p>
                <p className="flex items-center gap-3 text-ink-muted">
                  <Clock className="h-4 w-4 shrink-0 text-brand-primary" />
                  <span>{hq.hours}</span>
                </p>
              </div>
            </div>

            <div className="space-y-4 rounded-sm border border-border-warm bg-surface-card p-6">
              <h3 className="font-serif text-xl font-bold text-foreground">
                Offices & Direct Channels
              </h3>
              <div className="divide-y divide-border-warm">
                {CONTACT_INFO.regionalDesks.map((desk) => (
                  <div key={desk.city} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-bold text-foreground">{desk.city}</p>
                    <p className="text-xs text-ink-muted">{desk.detail}</p>
                    <p className="mt-0.5 text-xs font-semibold text-brand-primary">
                      {desk.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-border-warm bg-surface-warm p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
                  Visitor Assistance Desk
                </p>
                <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                  Send a Travel Inquiry
                </h2>
                <p className="text-sm text-ink-muted">
                  Questions on circuits, Eco Retreat seasons, or regional transit?
                  Use the form below for a client-side validation preview.
                </p>
              </div>

              <ContactFormClient />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
