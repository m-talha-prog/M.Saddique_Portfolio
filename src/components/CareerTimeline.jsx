import useReveal from "../hooks/useReveal";
import { careerJourney } from "../data/profile";

function TimelineCard({ item, index }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal shrink-0 w-[280px] md:w-[300px] snap-start"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="relative pt-8">
        <span className="absolute top-0 left-0 w-2.5 h-2.5 rounded-full bg-brass ring-4 ring-obsidian" />
        <p className="text-xs tracking-[0.14em] uppercase text-brass mb-3">{item.period}</p>
        <div className="bg-charcoal/70 border border-ivory/10 rounded-lg p-6 h-full">
          <h3 className="font-display text-xl text-ivory leading-snug">{item.role}</h3>
          <p className="mt-2 text-sm text-ivory/60">{item.company}</p>
          {item.location && (
            <p className="mt-3 text-xs text-ivory/40 flex items-center gap-1.5">
              <span aria-hidden="true">&#8226;</span>
              {item.location}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CareerTimeline() {
  const headerRef = useReveal();

  return (
    <section id="journey" className="relative bg-obsidian py-24 md:py-32">
      <div className="mx-auto max-w-content section-pad">
        <div ref={headerRef} className="reveal max-w-2xl mb-14 md:mb-16">
          <p className="eyebrow mb-5">Career Journey</p>
          <h2 className="section-title">25+ Years of Professional Progression</h2>
        </div>
      </div>

      {/* Horizontal line + scroll track */}
      <div className="relative">
        <div
          className="hidden md:block absolute left-0 right-0 top-[3.15rem] h-px bg-ivory/10"
          aria-hidden="true"
        />
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-6 md:gap-8 section-pad pb-4 snap-x snap-mandatory min-w-max lg:min-w-0 lg:mx-auto lg:max-w-content">
            {careerJourney.map((item, i) => (
              <TimelineCard item={item} index={i} key={item.period} />
            ))}
          </div>
        </div>
        <p className="md:hidden mt-2 section-pad text-xs text-ivory/35">
          Swipe to see the full journey &rarr;
        </p>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { height: 6px; }
        .scrollbar-hide::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-hide::-webkit-scrollbar-thumb { background: rgba(196,164,102,0.3); border-radius: 4px; }
      `}</style>
    </section>
  );
}
