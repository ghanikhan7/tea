import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { siteConfig } from '@/data/siteConfig';
import { Container } from '@/components/common';
import BrandLogo from './BrandLogo';

export default function Footer({ className = '' }) {
  const currentYear = new Date().getFullYear();
  const { phone, email, address } = siteConfig.contact;
  const { instagram, facebook, linkedin } = siteConfig.social;

  const socialEntries = [
    { label: 'Instagram', href: instagram },
    { label: 'Facebook', href: facebook },
    { label: 'LinkedIn', href: linkedin },
  ];

  return (
    <footer
      className={`border-t-2 border-[var(--color-secondary)] bg-[var(--color-primary-dark)] text-[var(--color-text-inverse)] ${className}`.trim()}
    >
      <Container size="2xl">
        <div className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />

            <p className="mt-5 max-w-sm text-sm leading-[var(--leading-relaxed)] text-[var(--color-text-inverse)]/80">
              {siteConfig.brand.heritage} crafted in {siteConfig.brand.location}. Serving Indian homes and
              hospitality partners with authentic chai masala.
            </p>

            <div className="mt-5 space-y-2.5 text-sm text-[var(--color-text-inverse)]/85">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--color-secondary-light)]" aria-hidden="true" />
                <span>{address}</span>
              </div>
              {phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-secondary-light)]" aria-hidden="true" />
                  <a href={`tel:${phone}`} className="hover:text-[var(--color-secondary-light)]">
                    {phone}
                  </a>
                </div>
              )}
              {email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--color-secondary-light)]" aria-hidden="true" />
                  <a href={`mailto:${email}`} className="hover:text-[var(--color-secondary-light)]">
                    {email}
                  </a>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {socialEntries.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[var(--radius-sm)] border border-[var(--color-secondary)]/45 px-3 py-1.5 text-xs font-medium text-[var(--color-text-inverse)]/90 transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary-light)]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to="/contact"
                    className="rounded-[var(--radius-sm)] border border-[var(--color-secondary)]/30 px-3 py-1.5 text-xs font-medium text-[var(--color-text-inverse)]/75 transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary-light)]"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-light)]">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-[var(--color-text-inverse)]/80 transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-secondary-light)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="gold-hairline opacity-40" />

        <div className="flex flex-col items-start justify-between gap-3 py-6 text-xs text-[var(--color-text-inverse)]/70 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brand.name}. All rights reserved. · Co-Founder:{' '}
            {siteConfig.brand.coFounder}
          </p>
          <p className="tracking-[var(--tracking-wide)] uppercase text-[var(--color-secondary-light)]/90">
            {siteConfig.brand.tagline}
          </p>
        </div>
      </Container>
    </footer>
  );
}
