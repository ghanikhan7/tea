import { Link } from 'react-router-dom';

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-3.5 text-base gap-2.5',
};

export default function PrimaryButton({
  children,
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
  const widthClass = fullWidth ? 'w-full' : '';
  const disabledClass = disabled ? 'opacity-50 pointer-events-none' : '';

  const baseClasses = [
    'inline-flex items-center justify-center font-semibold tracking-wide',
    'rounded-[var(--radius-sm)]',
    'bg-[var(--color-primary)] text-[var(--color-surface)]',
    'border border-[var(--color-primary)]',
    'shadow-[var(--shadow-sm)]',
    'transition-all duration-[var(--duration-base)] ease-[var(--ease-elegant)]',
    'hover:bg-[var(--color-primary-dark)] hover:border-[var(--color-secondary)] hover:shadow-[var(--shadow-md)]',
    'active:translate-y-px',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-cream)]',
    'cursor-pointer select-none',
    sizeClass,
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
