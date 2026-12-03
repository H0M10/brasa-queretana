interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';
  const primaryInk = isLight ? '#FFFFFF' : '#1A1715';
  const secondaryInk = isLight ? '#D6CFC7' : '#59524C';

  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap select-none">
      <svg
        viewBox="0 0 64 64"
        className="h-10 w-10 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="60" height="60" rx="3" fill="#1A1715" />
        <rect
          x="3.5"
          y="3.5"
          width="57"
          height="57"
          rx="2"
          stroke="#8F1D1D"
          strokeWidth="2"
        />
        {/* Arcos de Querétaro */}
        <path
          d="M12 47V36C12 32.6863 14.6863 30 18 30C21.3137 30 24 32.6863 24 36V47"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M26 47V36C26 32.6863 28.6863 30 32 30C35.3137 30 38 32.6863 38 36V47"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M40 47V36C40 32.6863 42.6863 30 46 30C49.3137 30 52 32.6863 52 36V47"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path d="M10 27H54" stroke="#DDD6CC" strokeWidth="2" strokeLinecap="round" />
        {/* Brasa */}
        <path
          d="M32 10.5C32 10.5 38.5 15.6 38.5 20.4C38.5 23.5 35.8 25.6 32 25.6C28.2 25.6 25.5 23.5 25.5 20.4C25.5 17.9 27.1 15.6 28.4 14.4C28.4 16.4 29.8 17.6 31.2 17.6C32.7 17.6 33.4 16.2 32 10.5Z"
          fill="#8F1D1D"
        />
        <circle cx="32" cy="20.8" r="2.1" fill="#B8863B" />
      </svg>
      <span className="shrink-0 whitespace-nowrap leading-none">
        <span
          className="block whitespace-nowrap shrink-0 font-display text-[20px] font-bold uppercase tracking-[0.02em] sm:text-[22px]"
          style={{ color: primaryInk }}
        >
          Brasa Queretana
        </span>
        {!compact && (
          <span
            className="mt-0.5 block whitespace-nowrap shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: secondaryInk }}
          >
            Cortes Selectos · Querétaro
          </span>
        )}
      </span>
    </span>
  );
}
