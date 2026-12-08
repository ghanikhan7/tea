import { Link, useParams } from 'react-router-dom';
import { siteConfig } from '@/data/siteConfig';
import { Container, PrimaryButton, SectionHeading } from '@/components/common';

const POLICY_CONTENT = {
  privacy: {
    eyebrow: 'Legal & Privacy',
    title: 'Privacy Policy',
    paragraphs: [
      `${siteConfig.brand.name} (${siteConfig.brand.location}) respects your privacy. Information submitted through our checkout, contact, distributor, or bulk order forms—such as your name, business details, phone number, email address, and delivery address—is used solely to respond to your enquiry or coordinate your order.`,
      'Cart selections on this website are stored locally in your browser so your shopping bag persists between visits.',
      'For questions regarding your submitted information, please reach out through our Contact page.',
    ],
  },
  terms: {
    eyebrow: 'Terms of Use',
    title: 'Terms & Conditions',
    paragraphs: [
      `This website is operated by ${siteConfig.brand.name} (${siteConfig.brand.location}). Product availability, pack specifications (100g), commercial pricing, and bulk/distributor trade terms are subject to confirmation by our team.`,
      'Submitting an order request or B2B enquiry initiates direct coordination with our sales desk and does not process online card payments automatically on this site.',
    ],
  },
  shipping: {
    eyebrow: 'Fulfilment & Enquiries',
    title: 'Shipping & Enquiries',
    paragraphs: [
      `Orders and bulk dispatches are coordinated from ${siteConfig.brand.location}. Delivery timelines, shipping charges, and commercial freight schedules vary by order size and destination city.`,
      'For urgent household or HoReCa requirements, please submit a request via Checkout, Bulk Orders, or Contact Us.',
    ],
  },
};

export default function PolicyPage() {
  const { type } = useParams();
  const policy = POLICY_CONTENT[type] || POLICY_CONTENT.privacy;

  return (
    <div className="bg-[var(--color-bg-cream)] pb-20">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-cream-alt)] py-12 sm:py-16">
        <Container size="xl">
          <SectionHeading eyebrow={policy.eyebrow} title={policy.title} />
        </Container>
      </section>

      <section className="pt-10 sm:pt-12">
        <Container size="md">
          <div className="space-y-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-10 shadow-[var(--shadow-card)] text-base leading-[var(--leading-relaxed)] text-[var(--color-text-secondary)]">
            {policy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="border-t border-[var(--color-border)] pt-6 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/contact"
                className="text-sm font-semibold text-[var(--color-primary)] underline underline-offset-4"
              >
                Contact {siteConfig.brand.name}
              </Link>
              <PrimaryButton size="sm" to="/shop">
                Return to Shop
              </PrimaryButton>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
