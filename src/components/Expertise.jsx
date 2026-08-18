import useReveal from "../hooks/useReveal";
import { expertiseAreas } from "../data/profile";

function Card({ area, index }) {
  const ref = useReveal();
  return (
    <article
      ref={ref}
      className="reveal group relative bg-charcoal/60 border border-ivory/10 rounded-xl p-8 md:p-10 transition-all duration-500 hover:border-brass/40 hover:bg-charcoal"
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="flex items-start justify-between mb-8">
        <span className="font-display text-5xl text-brass/40 group-hover:text-brass/70 transition-colors duration-500">
          {area.number}
        </span>
        <span className="w-10 h-10 rounded-full border border-ivory/15 flex items-center justify-center text-brass opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-500">
          &rarr;
        </span>
      </div>
      <h3 className="font-display text-2xl md:text-[1.75rem] text-ivory mb-5">{area.title}</h3>
      <ul className="space-y-2.5">
        {area.points.map((p) => (
          <li key={p} className="flex items-center gap-3 text-sm text-ivory/60">
            <span className="w-1 h-1 rounded-full bg-brass/70 shrink-0" />
            {p}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Expertise() {
  const headerRef = useReveal();
  return (
    <section id="expertise" className="relative bg-obsidian py-24 md:py-32">
      <div className="mx-auto max-w-content section-pad">
        <div ref={headerRef} className="reveal max-w-2xl mb-16 md:mb-20">
          <p className="eyebrow mb-5">Areas of Expertise</p>
          <h2 className="section-title">Where Veterinary Science Meets Production Performance</h2>
          <p className="mt-6 text-ivory/60 text-base md:text-lg leading-relaxed">
            A practical approach built around flock health, production discipline, breeder
            management and the relationship between genetics, nutrition and husbandry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {expertiseAreas.map((area, i) => (
            <Card area={area} index={i} key={area.number} />
          ))}
        </div>
      </div>
    </section>
  );
}
