const MAX_WIDTH_MAP = {
  sm: 'max-w-[var(--container-sm)]',
  md: 'max-w-[var(--container-md)]',
  lg: 'max-w-[var(--container-lg)]',
  xl: 'max-w-[var(--container-xl)]',
  '2xl': 'max-w-[var(--container-2xl)]',
};

export default function Container({
  children,
  size = 'xl',
  as: Tag = 'div',
  className = '',
  ...props
}) {
  const maxWidthClass = MAX_WIDTH_MAP[size] || MAX_WIDTH_MAP.xl;

  return (
    <Tag
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${maxWidthClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  );
}
