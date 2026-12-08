export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  showOrnament = true,
  as: HeadingTag = 'h2',
  className = '',
}) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  const alignClasses = isCentered ? 'text-center items-center mx-auto' : 'text-left items-start';
  const eyebrowColor = isDark ? 'text-[var(--color-secondary-light)]' : 'text-[var(--color-secondary-dark)]';
  const titleColor = isDark ? 'text-[var(--color-text-inverse)]' : 'text-[var(--color-text-primary)]';
  const subtitleColor = isDark ? 'text-[var(--color-text-inverse)]/80' : 'text-[var(--color-text-secondary)]';

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses} ${className}`.trim()}>
      {eyebrow && (
        <span
          className={`text-[var(--text-xs)] font-semibold uppercase tracking-[var(--tracking-eyebrow)] mb-2.5 ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      )}

      <HeadingTag
        className={`font-[var(--font-display)] text-[length:var(--text-3xl)] font-semibold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] ${titleColor}`}
      >
        {title}
      </HeadingTag>

      {showOrnament && (
        <div
          aria-hidden="true"
          className={`mt-4 flex items-center gap-2.5 ${isCentered ? 'justify-center' : 'justify-start'}`}
        >
          <span className="h-px w-8 bg-[var(--color-secondary)]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-secondary)]" />
          <span className="h-px w-8 bg-[var(--color-secondary)]" />
        </div>
      )}

      {subtitle && (
        <p
          className={`mt-4 text-[length:var(--text-base)] leading-[var(--leading-normal)] ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
