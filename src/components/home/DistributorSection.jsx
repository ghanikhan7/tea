import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container, EnquiryForm, SecondaryButton, SectionHeading } from '@/components/common';

const PARTNERSHIP_HIGHLIGHTS = [
  'Regional & city-level distributorships and super-stockist opportunities',
  'Dedicated trade support for supermarkets, modern retail, and grocery chains',
  'Consistent supply of 100g retail-ready T Tonic Chai Masala packs',
  'Direct coordination from Archana Foods in Somajiguda, Hyderabad',
];

export default function DistributorSection() {
  return (
    <section
      id="distributors"
      className="scroll-mt-24 border-y border-[var(--color-secondary)]/35 bg-[var(--color-primary-dark)] py-[var(--space-section-sm)] sm:py-[var(--space-section-md)] text-[var(--color-text-inverse)]"
    >
      <Container size="xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <SectionHeading
              align="left"
              theme="dark"
              eyebrow="B2B Trade Partnerships"
              title="Become a T TONIC Distributor"
              subtitle="Partner with us to bring T Tonic Chai Masala to neighbourhood retailers, supermarkets, and tea lovers across your territory."
            />

            <ul className="mt-7 space-y-3.5">
              {PARTNERSHIP_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[var(--color-text-inverse)]/85">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary-light)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <SecondaryButton
                variant="light"
                to="/distributors"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Distributor Program Details
              </SecondaryButton>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <EnquiryForm type="distributor" theme="dark" />
          </div>
        </div>
      </Container>
    </section>
  );
}
