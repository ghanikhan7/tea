import { Building2, Coffee, Hotel, PackageCheck, Store, Utensils } from 'lucide-react';
import {
  Container,
  EnquiryForm,
  SectionHeading,
  WhatsAppButton,
} from '@/components/common';

const BUYER_CATEGORIES = [
  { icon: Store, title: 'Wholesalers & Traders', detail: 'Wholesale spice & FMCG supply requirements.' },
  { icon: Utensils, title: 'Restaurants & QSRs', detail: 'Consistent chai flavour across every service.' },
  { icon: Hotel, title: 'Hotels & Resorts', detail: 'Reliable hospitality supply for guest dining & lounges.' },
  { icon: Coffee, title: 'Cafés & Tea Bars', detail: 'Signature spiced chai blends for specialty beverage menus.' },
  { icon: Building2, title: 'Corporate Offices', detail: 'Pantry supply for daily team hospitality.' },
  { icon: PackageCheck, title: 'Events & Catering', detail: 'Scheduled bulk packs for weddings and large gatherings.' },
];

export default function BulkOrdersPage() {
  return (
    <div className="bg-[var(--color-bg-cream)] pb-20">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-primary-dark)] py-16 sm:py-20 text-[var(--color-text-inverse)]">
        <Container size="xl">
          <SectionHeading
            theme="dark"
            eyebrow="Wholesale & HoReCa Supply"
            title="Bulk & Institutional Orders"
            subtitle="Direct bulk supply of T Tonic Chai Masala (100g) for wholesalers, supermarkets, restaurants, hotels, and catering teams."
          />
        </Container>
      </section>

      <section className="py-[var(--space-section-sm)] sm:py-[var(--space-section-md)]">
        <Container size="xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Commercial Supply"
                title="Serving Foodservice & Wholesale Buyers"
                subtitle="Tell us your estimated volume and delivery city to receive a tailored commercial quote."
              />

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {BUYER_CATEGORIES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-xs)]"
                    >
                      <Icon className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                      <h3 className="mt-2.5 font-[var(--font-display)] text-base font-semibold text-[var(--color-text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--color-text-secondary)]">{item.detail}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-cream-alt)] p-6">
                <h3 className="font-[var(--font-display)] text-xl font-semibold text-[var(--color-text-primary)]">
                  Need Immediate Bulk Assistance?
                </h3>
                <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                  Connect directly with our bulk desk on WhatsApp for wholesale pricing and dispatch timelines.
                </p>
                <div className="mt-4">
                  <WhatsAppButton
                    label="Message Bulk Desk on WhatsApp"
                    message="Hello T TONIC team, I would like to place a bulk order enquiry for T Tonic Chai Masala."
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm type="bulk" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
