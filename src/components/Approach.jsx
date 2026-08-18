import useReveal from "../hooks/useReveal";
import { approachStages } from "../data/profile";

function Stage({ stage, index, isLast }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal relative flex-1" style={{ transitionDelay: `${index * 100}ms` }}>
      <div className="flex md:flex-col items-start gap-5 md:gap-0">
        <span className="font-display text-lg text-obsidian bg-brass w-11 h-11 rounded-full flex items-center justify-center shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="md:mt-6">
          <h3 className="font-display text-2xl text-ivory">{stage.title}</h3>
          <p className="mt-2 text-sm md:text-base text-ivory/60 leading-relaxed max-w-xs">
            {stage.description}
          </p>
        </div>
      </div>
      {!isLast && (
        <span
          className="hidden md:block absolute top-[22px] left-[calc(100%_-_1.25rem)] w-[calc(100%_-_1.5rem)] h-px bg-ivory/15"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

export default function Approach() {
  const headerRef = useReveal();
  return (
    <section className="relative bg-obsidian py-24 md:py-32">
      <div className="mx-auto max-w-content section-pad">
        <div ref={headerRef} className="reveal max-w-2xl mb-16 md:mb-20">
          <p className="eyebrow mb-5">Method</p>
          <h2 className="section-title">A Practical Approach to Poultry Performance</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-10 md:gap-6">
          {approachStages.map((stage, i) => (
            <Stage
              stage={stage}
              index={i}
              isLast={i === approachStages.length - 1}
              key={stage.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
