import useReveal from "../hooks/useReveal";
import { identity } from "../data/profile";

export default function Contact() {
  const ref = useReveal();

  return (
    <section id="contact" className="relative bg-charcoal py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-pasturedeep/25 blur-[160px] pointer-events-none" />

      <div ref={ref} className="reveal relative mx-auto max-w-content section-pad text-center">
        <p className="eyebrow mb-6">Get in Touch</p>
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-ivory leading-[1.05] mb-8">
          Let&rsquo;s Talk Poultry
        </h2>
        <p className="max-w-xl mx-auto text-ivory/60 text-base md:text-lg leading-relaxed mb-12">
          For professional connections, industry discussions and opportunities to exchange
          knowledge and experience.
        </p>

        <div className="flex flex-col items-center gap-2 mb-12">
          <p className="font-display text-2xl text-ivory">{identity.name}, {identity.credential}</p>
          <p className="text-ivory/50 text-sm">{identity.location}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={`mailto:${identity.email}`} className="btn-primary">
            {identity.email}
          </a>
          <a
            href={identity.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            LinkedIn Profile
          </a>
        </div>

        <a
          href={`tel:${identity.phoneHref}`}
          className="inline-block mt-8 text-sm text-ivory/40 hover:text-brass transition-colors"
        >
          {identity.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
