import { Link } from 'react-router-dom';

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-3.5 text-base gap-2.5',
};

const VARIANT_CLASSES = {
  outline: [
    'bg-transparent text-[var(--color-primary)]',
    'border border-[var(--color-primary)]',
    'hover:bg-[var(--color-primary)] hover:text-[var(--color-surface)] hover:shadow-[var(--shadow-sm)]',
  ].join(' '),
  gold: [
    'bg-[var(--color-secondary)] text-[var(--color-text-primary)]',
    'border border-[var(--color-secondary)]',
    'shadow-[var(--shadow-xs)]',
    'hover:bg-[var(--color-secondary-dark)] hover:border-[var(--color-secondary-dark)] hover:text-[var(--color-surface)] hover:shadow-[var(--shadow-gold-glow)]',
  ].join(' '),
  ghost: [
    'bg-transparent text-[var(--color-text-primary)]',
    'border border-transparent',
    'hover:bg-[var(--color-bg-cream-alt)] hover:text-[var(--color-primary)]',
  ].join(' '),
  light: [
    'bg-transparent text-[var(--color-text-inverse)]',
    'border border-[var(--color-secondary)]/70',
    'hover:bg-[var(--color-secondary)]/15 hover:border-[var(--color-secondary-light)]',
  ].join(' '),
};

export default function SecondaryButton({
  children,
  variant = 'outline',
  size = 'md',
  fullWidth = false,
  leftIcon = null,
  rightIcon = null,
  to,
  href,
  disabled = false,
  type = 'button',
  className = '',
  ...props
}) {
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.outline;
  const widthClass = fullWidth ? 'w-full' : '';
  const disabledClass = disabled ? 'opacity-50 pointer-events-none' : '';

  const baseClasses = [
    'inline-flex items-center justify-center font-semibold tracking-wide',
    'rounded-[var(--radius-sm)]',
    'transition-all duration-[var(--duration-base)] ease-[var(--ease-elegant)]',
    'active:translate-y-px',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-cream)]',
    'cursor-pointer select-none',
    sizeClass,
    variantClass,
    widthClass,
    disabledClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} aria-disabled={disabled} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClasses} aria-disabled={disabled} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={baseClasses} {...props}>
      {content}
    </button>
  );
}
