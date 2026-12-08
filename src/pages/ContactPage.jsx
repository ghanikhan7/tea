import { Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import {
  Container,
  EnquiryForm,
  SecondaryButton,
  SectionHeading,
  WhatsAppButton,
} from '@/components/common';

export default function ContactPage() {
  const { phone, email, address } = siteConfig.contact;

  return (
    <div className="bg-[var(--color-bg-cream)] pb-20">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-primary-dark)] py-16 sm:py-20 text-[var(--color-text-inverse)]">
        <Container size="xl">
          <SectionHeading
            theme="dark"
            eyebrow="Connect With T TONIC"
            title="Contact Us"
            subtitle={`Reach our team in ${siteConfig.brand.location} for product orders, bulk supply, or distributor partnerships.`}
          />
        </Container>
      </section>

      <section className="py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
        <Container size="xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]">
                <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)]">
                  {siteConfig.brand.name}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
                  {siteConfig.brand.tagline}
                </p>

                <div className="mt-6 space-y-4 text-sm text-[var(--color-text-secondary)]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                    <div>
                      <span className="block font-semibold text-[var(--color-text-primary)]">Location</span>
                      <span>{address}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                    <div>
                      <span className="block font-semibold text-[var(--color-text-primary)]">Co-Founder</span>
                      <span>{siteConfig.brand.coFounder}</span>
                    </div>
                  </div>

                  {phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                      <div>
                        <span className="block font-semibold text-[var(--color-text-primary)]">Phone</span>
                        <a href={`tel:${phone}`} className="hover:text-[var(--color-primary)]">
                          {phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {email && (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                      <div>
                        <span className="block font-semibold text-[var(--color-text-primary)]">Email</span>
                        <a href={`mailto:${email}`} className="hover:text-[var(--color-primary)]">
                          {email}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div
                id="whatsapp"
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-cream-alt)] p-6"
              >
                <h3 className="font-[var(--font-display)] text-xl font-semibold text-[var(--color-text-primary)]">
                  Quick Business Desks
                </h3>
                <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                  Looking specifically for retail distributorship or wholesale bulk pricing?
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <WhatsAppButton label="WhatsApp T TONIC" />
                  <SecondaryButton variant="outline" size="sm" to="/distributors">
                    Distributors
                  </SecondaryButton>
                  <SecondaryButton variant="outline" size="sm" to="/bulk-orders">
                    Bulk Orders
                  </SecondaryButton>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm type="contact" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
