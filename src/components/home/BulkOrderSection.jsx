import { ArrowRight, Building2, Coffee, Hotel, Store } from 'lucide-react';
import { Container, EnquiryForm, SecondaryButton, SectionHeading, WhatsAppButton } from '@/components/common';

const BULK_SEGMENTS = [
  { icon: Store, label: 'Wholesalers & Supermarkets' },
  { icon: Coffee, label: 'Cafés & Tea Lounges' },
  { icon: Hotel, label: 'Hotels & Restaurants' },
  { icon: Building2, label: 'Corporate & Event Catering' },
];

export default function BulkOrderSection() {
  return (
    <section
      id="bulk-orders"
      className="scroll-mt-24 bg-[var(--color-bg-cream)] py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]"
    >
      <Container size="xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Wholesale & HoReCa"
              title="Bulk & Institutional Orders"
              subtitle="Consistent blend quality for restaurants, hotels, offices, wholesalers, and bulk buyers looking for dependable chai masala supply."
            />

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BULK_SEGMENTS.map((segment) => {
                const Icon = segment.icon;
                return (
                  <div
                    key={segment.label}
                    className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 shadow-[var(--shadow-xs)]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-medium text-[var(--color-text-primary)]">
                      {segment.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                variant="inline"
                label="WhatsApp Bulk Desk"
                message="Hello T TONIC team, I would like to enquire about a bulk/wholesale order for T Tonic Chai Masala."
              />
              <SecondaryButton
                variant="outline"
                to="/bulk-orders"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Bulk Order Page
              </SecondaryButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <EnquiryForm type="bulk" theme="light" />
          </div>
        </div>
      </Container>
    </section>
  );
}
