import { NavLink } from 'react-router-dom';

export default function DesktopNav({ items = [], className = '' }) {
  return (
    <nav aria-label="Primary navigation" className={`hidden lg:flex items-center gap-7 ${className}`.trim()}>
      {items.map((item) => (
        <NavLink
          key={item.label}
          to={item.to || '/'}
          end={item.to === '/'}
          className={({ isActive }) =>
            [
              'relative py-1.5 text-[13px] font-semibold uppercase tracking-[var(--tracking-wide)] transition-colors duration-[var(--duration-fast)]',
              'after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[var(--color-secondary)] after:transition-all after:duration-[var(--duration-base)]',
              isActive
                ? 'text-[var(--color-primary)] after:w-full'
                : 'text-[var(--color-text-primary)] hover:text-[var(--color-primary)] after:w-0 hover:after:w-full',
            ].join(' ')
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
