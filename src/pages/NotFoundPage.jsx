import { Container, PrimaryButton, SecondaryButton } from '@/components/common';

export default function NotFoundPage() {
  return (
    <section className="py-24">
      <Container size="md" className="text-center">
        <span className="text-xs font-semibold uppercase tracking-[var(--tracking-eyebrow)] text-[var(--color-secondary-dark)]">
          404 · Page Not Found
        </span>
        <h1 className="mt-3 font-[var(--font-display)] text-4xl font-bold text-[var(--color-text-primary)]">
          We Couldn&rsquo;t Find That Page
        </h1>
        <p className="mt-3 text-base text-[var(--color-text-secondary)]">
          Explore T Tonic Chai Masala or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <PrimaryButton to="/">Go to Home</PrimaryButton>
          <SecondaryButton variant="outline" to="/shop">
            Visit Shop
          </SecondaryButton>
        </div>
      </Container>
    </section>
  );
}
