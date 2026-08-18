import useReveal from "../hooks/useReveal";
import { dataApproachFlow } from "../data/profile";

export default function DataApproach() {
  const ref = useReveal();

  return (
    <section className="relative bg-charcoal py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-content section-pad">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
          <div>
            <p className="eyebrow mb-5">A Data-Informed Approach</p>
            <h2 className="section-title mb-6">Reading the Flock, Not Just the Feed Chart</h2>
            <p className="text-ivory/60 text-base md:text-lg leading-relaxed max-w-md">
              Consistent poultry performance comes from connecting what happens at each
              stage — flock health feeding into nutrition decisions, nutrition shaping
              growth, and growth translating into efficiency.
            </p>
          </div>

          <div ref={ref} className="reveal relative">
            <svg
              viewBox="0 0 560 260"
              className="w-full h-auto"
              role="img"
              aria-label="Conceptual flow diagram: Health leads to Nutrition, leads to Growth, leads to Efficiency"
            >
              <defs>
                <linearGradient id="barGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#c4a466" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#c4a466" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              {dataApproachFlow.map((label, i) => {
                const barWidth = 84;
                const gap = 46;
                const x = 30 + i * (barWidth + gap);
                const heights = [90, 120, 150, 185];
                const h = heights[i];
                const y = 210 - h;
                return (
                  <g key={label}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={h}
                      className="data-bar"
                      style={{
                        animationDelay: `${i * 180}ms`,
                        transformOrigin: `${x + barWidth / 2}px 210px`,
                      }}
                      fill="url(#barGrad)"
                      rx="4"
                    />
                    <text
                      x={x + barWidth / 2}
                      y="234"
                      textAnchor="middle"
                      className="fill-ivory/60"
                      fontSize="13"
                      fontFamily="Manrope, sans-serif"
                      letterSpacing="0.5"
                    >
                      {label}
                    </text>
                    {i < dataApproachFlow.length - 1 && (
                      <path
                        d={`M ${x + barWidth + 8} ${y + h / 2} L ${x + barWidth + gap - 8} ${
                          y + h / 2 - 20
                        }`}
                        stroke="#c4a466"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        opacity="0.4"
                        fill="none"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
            <p className="mt-4 text-center text-xs text-ivory/35 tracking-wide">
              Conceptual illustration — represents an approach, not measured results.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .data-bar {
          transform: scaleY(0);
          animation: growBar 0.9s cubic-bezier(.22,1,.36,1) forwards;
          animation-play-state: paused;
        }
        .reveal.is-visible .data-bar {
          animation-play-state: running;
        }
        @keyframes growBar {
          to { transform: scaleY(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .data-bar { animation: none !important; transform: scaleY(1) !important; }
        }
      `}</style>
    </section>
  );
}
