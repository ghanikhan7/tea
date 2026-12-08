import { Building2, Handshake, Store, Truck } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import {
  Container,
  EnquiryForm,
  SectionHeading,
  WhatsAppButton,
} from '@/components/common';

const PARTNER_TYPES = [
  {
    icon: Truck,
    title: 'Regional Distributors',
    description: 'City and district-level distribution partners expanding neighbourhood retail availability.',
  },
  {
    icon: Store,
    title: 'Supermarkets & Modern Trade',
    description: 'Independent supermarkets, gourmet grocers, and regional retail chains.',
  },
  {
    icon: Building2,
    title: 'Super-Stockists',
    description: 'State and regional supply hubs serving multi-tier retail networks.',
  },
  {
    icon: Handshake,
    title: 'Specialty Retail Partners',
    description: 'Tea boutiques, gourmet food stores, and specialty Indian grocery stores.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Submit Territory Details',
    detail: 'Share your business profile, active markets, and distribution network via the enquiry form.',
  },
  {
    step: '02',
    title: 'Trade Discussion',
    detail: 'Our Hyderabad team reviews your territory fit and connects with commercial terms and pack margins.',
  },
  {
    step: '03',
    title: 'Launch Supply',
    detail: 'Receive coordinated dispatch of T Tonic Chai Masala (100g) packs with ongoing partnership support.',
  },
];

export default function DistributorsPage() {
  return (
    <div className="bg-[var(--color-bg-cream)] pb-20">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-primary-dark)] py-16 sm:py-20 text-[var(--color-text-inverse)]">
        <Container size="xl">
          <SectionHeading
            theme="dark"
            eyebrow="B2B Trade Network"
            title="Become a T TONIC Distributor"
            subtitle={`Partner with ${siteConfig.brand.name} (${siteConfig.brand.location}) to represent a heritage three-generation chai masala brand in your market.`}
          />
        </Container>
      </section>

      <section className="py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
        <Container size="xl">
          <SectionHeading
            eyebrow="Who We Partner With"
            title="Built for Scalable Retail Distribution"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER_TYPES.map((partner) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.title}
                  className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-secondary)]/50 bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-xl font-semibold text-[var(--color-text-primary)]">
                    {partner.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{partner.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
        <Container size="xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Onboarding Process"
                title="How Partnership Works"
                subtitle="A direct, transparent onboarding process managed from Hyderabad, India."
              />

              <ol className="mt-8 space-y-4">
                {STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-cream)] p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-primary)] font-[var(--font-display)] text-xs font-semibold text-[var(--color-text-inverse)]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-cream-alt)] p-5">
                <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Prefer direct WhatsApp coordination?
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  Reach our trade desk directly for regional distribution enquiries.
                </p>
                <div className="mt-4">
                  <WhatsAppButton
                    label="WhatsApp Trade Desk"
                    message="Hello T TONIC team, I would like to apply as a distributor."
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm type="distributor" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
