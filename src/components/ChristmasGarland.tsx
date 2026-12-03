export function ChristmasGarland() {
  const bulbs = [
    { x: 50, y: 36, color: '#A8281C', delay: '0s' },
    { x: 150, y: 22, color: '#C6933E', delay: '0.4s' },
    { x: 250, y: 36, color: '#F7F1E7', delay: '0.8s' },
    { x: 350, y: 22, color: '#1E3F31', delay: '1.2s' },
    { x: 450, y: 36, color: '#C6933E', delay: '0.2s' },
    { x: 550, y: 22, color: '#A8281C', delay: '0.6s' },
    { x: 650, y: 36, color: '#F7F1E7', delay: '1s' },
    { x: 750, y: 22, color: '#C6933E', delay: '1.4s' },
    { x: 850, y: 36, color: '#A8281C', delay: '0.3s' },
    { x: 950, y: 22, color: '#1E3F31', delay: '0.7s' },
    { x: 1050, y: 36, color: '#F7F1E7', delay: '1.1s' },
    { x: 1150, y: 22, color: '#C6933E', delay: '1.5s' },
    { x: 1250, y: 36, color: '#A8281C', delay: '0.5s' },
    { x: 1350, y: 22, color: '#F7F1E7', delay: '0.9s' },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative -mt-4 hidden bg-[#14100E] pb-4 sm:block"
    >
      <svg
        viewBox="0 0 1400 56"
        className="mx-auto h-auto w-full max-w-[110rem]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 12 Q50 42 100 12 Q150 28 200 12 Q250 42 300 12 Q350 28 400 12 Q450 42 500 12 Q550 28 600 12 Q650 42 700 12 Q750 28 800 12 Q850 42 900 12 Q950 28 1000 12 Q1050 42 1100 12 Q1150 28 1200 12 Q1250 42 1300 12 Q1350 28 1400 12"
          fill="none"
          stroke="#C6933E"
          strokeOpacity="0.45"
          strokeWidth="1.6"
        />
        {bulbs.map((b, idx) => (
          <g
            key={idx}
            className="animate-twinkle"
            style={{ animationDelay: b.delay }}
          >
            <circle cx={b.x} cy={b.y} r="9" fill={b.color} opacity="0.22" />
            <circle cx={b.x} cy={b.y} r="4.1" fill={b.color} />
          </g>
        ))}
      </svg>
    </div>
  );
}
