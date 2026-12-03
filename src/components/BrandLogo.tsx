interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';
  const primaryInk = isLight ? '#F7F1E7' : '#1C1613';
  const secondaryInk = isLight ? '#C2B6A6' : '#5C4F46';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 64 64"
        className="h-10 w-10 shrink-0 sm:h-11 sm:w-11"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="12"
          fill={isLight ? '#1D1714' : '#14100E'}
          stroke="#C6933E"
          strokeWidth="1.4"
          strokeOpacity="0.72"
        />
        {/* Arcos del Acueducto de Querétaro */}
        <path
          d="M12 47V36C12 32.6863 14.6863 30 18 30C21.3137 30 24 32.6863 24 36V47"
          stroke="#F7F1E7"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M26 47V36C26 32.6863 28.6863 30 32 30C35.3137 30 38 32.6863 38 36V47"
          stroke="#F7F1E7"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M40 47V36C40 32.6863 42.6863 30 46 30C49.3137 30 52 32.6863 52 36V47"
          stroke="#F7F1E7"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path d="M10 27H54" stroke="#C6933E" strokeWidth="2" strokeLinecap="round" />
        {/* Brasa superior */}
        <path
          d="M32 10.5C32 10.5 38.5 15.6 38.5 20.4C38.5 23.5 35.8 25.6 32 25.6C28.2 25.6 25.5 23.5 25.5 20.4C25.5 17.9 27.1 15.6 28.4 14.4C28.4 16.4 29.8 17.6 31.2 17.6C32.7 17.6 33.4 16.2 32 10.5Z"
          fill="#A8281C"
        />
        <circle cx="32" cy="20.8" r="2.1" fill="#C6933E" />
      </svg>
      <span className="leading-none">
        <span
          className="block font-display text-[19px] font-semibold tracking-tight sm:text-[21px]"
          style={{ color: primaryInk }}
        >
          Brasa Queretana
        </span>
        {!compact && (
          <span
            className="mt-1 block font-condensed text-[10.5px] font-semibold uppercase tracking-[0.26em]"
            style={{ color: secondaryInk }}
          >
            Cortes Selectos · Querétaro
          </span>
        )}
      </span>
    </span>
  );
}
