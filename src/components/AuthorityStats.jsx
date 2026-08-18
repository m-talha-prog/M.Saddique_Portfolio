import useReveal from "../hooks/useReveal";
import { authorityMetrics } from "../data/profile";

export default function AuthorityStats() {
  const ref = useReveal();

  return (
    <section className="relative bg-charcoal border-y border-ivory/10">
      <div
        ref={ref}
        className="reveal mx-auto max-w-content section-pad py-10 md:py-12 grid grid-cols-2 md:grid-cols-5 gap-y-8 gap-x-4"
      >
        {authorityMetrics.map((m, i) => (
          <div
            key={m.label}
            className={`text-center md:text-left ${i > 0 ? "md:border-l md:border-ivory/10 md:pl-6" : ""}`}
          >
            <p className="font-display text-3xl md:text-4xl text-brass leading-none">{m.value}</p>
            <p className="mt-2 text-[0.68rem] md:text-xs tracking-[0.14em] uppercase text-ivory/55">
              {m.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
