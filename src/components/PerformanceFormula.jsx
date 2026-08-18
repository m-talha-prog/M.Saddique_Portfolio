import useReveal from "../hooks/useReveal";
import { formulaSteps } from "../data/profile";

export default function PerformanceFormula() {
  const ref = useReveal();
  const last = formulaSteps.length - 1;

  return (
    <section className="relative bg-pasturedeep/95 py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian/60 pointer-events-none" />

      <div className="relative mx-auto max-w-content section-pad">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="eyebrow mb-5">The Signature Approach</p>
          <h2 className="section-title">The Formula Behind Better Flocks</h2>
          <p className="mt-6 text-ivory/70 text-base md:text-lg leading-relaxed">
            Sustainable poultry performance depends on the interaction between genetic
            potential, nutrition, flock health and disciplined husbandry.
          </p>
        </div>

        {/* Desktop: horizontal flow */}
        <div className="hidden md:block relative">
          <svg
            className="absolute top-1/2 left-0 w-full -translate-y-1/2"
            height="4"
            viewBox="0 0 1000 4"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="2"
              x2="1000"
              y2="2"
              stroke="#c4a466"
              strokeWidth="1"
              strokeDasharray="1000"
              strokeDashoffset="1000"
              className="formula-line"
              pathLength="1000"
            />
          </svg>

          <div className="relative grid grid-cols-5 gap-4">
            {formulaSteps.map((step, i) => (
              <div key={step} className="flex flex-col items-center">
                <div
                  className="formula-node w-4 h-4 rounded-full bg-brass ring-4 ring-pasturedeep shadow-[0_0_0_1px_rgba(196,164,102,0.4)]"
                  style={{ animationDelay: `${400 + i * 260}ms` }}
                />
                <span className="mt-5 font-display text-xl lg:text-2xl text-ivory tracking-wide">
                  {step}
                </span>
                {i === last && (
                  <span className="mt-1 text-[0.65rem] tracking-[0.18em] uppercase text-brass">
                    The outcome
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical flow */}
        <div className="md:hidden relative pl-6">
          <span className="absolute left-[7px] top-2 bottom-2 w-px bg-ivory/15" aria-hidden="true" />
          <div className="flex flex-col gap-10">
            {formulaSteps.map((step, i) => (
              <div key={step} className="relative flex items-center gap-5">
                <span className="absolute -left-6 w-3.5 h-3.5 rounded-full bg-brass ring-4 ring-pasturedeep" />
                <span className="font-display text-2xl text-ivory">{step}</span>
                {i === last && (
                  <span className="text-[0.6rem] tracking-[0.18em] uppercase text-brass">
                    The outcome
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .formula-line {
          animation: drawFormula 1.6s cubic-bezier(.22,1,.36,1) forwards;
          animation-play-state: paused;
        }
        .reveal.is-visible .formula-line {
          animation-play-state: running;
        }
        @keyframes drawFormula {
          to { stroke-dashoffset: 0; }
        }
        .formula-node {
          opacity: 0;
          transform: scale(0.4);
          animation: nodeIn 0.5s ease-out forwards;
          animation-play-state: paused;
        }
        .reveal.is-visible .formula-node {
          animation-play-state: running;
        }
        @keyframes nodeIn {
          to { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .formula-line, .formula-node { animation: none !important; opacity: 1 !important; stroke-dashoffset: 0 !important; transform: none !important; }
        }
      `}</style>
    </section>
  );
}
