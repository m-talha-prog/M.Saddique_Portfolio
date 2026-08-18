import heroWebp from "../assets/images/portrait-hero.webp";
import heroJpg from "../assets/images/portrait-hero.jpg";
import heroWebpMd from "../assets/images/portrait-hero-md.webp";
import heroJpgMd from "../assets/images/portrait-hero-md.jpg";
import heroWebpSm from "../assets/images/portrait-hero-sm.webp";
import heroJpgSm from "../assets/images/portrait-hero-sm.jpg";
import { identity, heroSupportingLine, heroDescription } from "../data/profile";

function scrollTo(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-obsidian"
    >
      {/* Ambient background texture */}
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-pasturedeep/30 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-brass/10 blur-[160px] pointer-events-none" />

      <div className="relative mx-auto max-w-content w-full section-pad grid lg:grid-cols-[1.05fr_0.95fr] gap-16 lg:gap-10 items-center">
        {/* Text column */}
        <div className="order-2 lg:order-1">
          <p className="eyebrow mb-6 animate-fadeUp">Poultry Production &amp; Health Specialist</p>

          <h1 className="font-display text-[13vw] leading-[0.98] sm:text-6xl md:text-7xl xl:text-[5.5rem] text-ivory animate-fadeUp [animation-delay:120ms] opacity-0">
            {identity.name}
          </h1>

          <p className="mt-6 text-ivorydim text-base md:text-lg font-medium tracking-wide animate-fadeUp [animation-delay:220ms] opacity-0">
            {heroSupportingLine}
          </p>

          <p className="mt-6 max-w-xl text-ivory/70 text-base md:text-lg leading-relaxed animate-fadeUp [animation-delay:320ms] opacity-0">
            {heroDescription}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 animate-fadeUp [animation-delay:420ms] opacity-0">
            <button onClick={() => scrollTo("#expertise")} className="btn-primary">
              Explore Expertise
              <span aria-hidden="true">&rarr;</span>
            </button>
            <button onClick={() => scrollTo("#journey")} className="btn-ghost">
              View Professional Journey
            </button>
          </div>

          <div className="mt-12 flex items-center gap-3 text-sm text-ivory/50 animate-fadeUp [animation-delay:520ms] opacity-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 22s7-6.1 7-12A7 7 0 1 0 5 10c0 5.9 7 12 7 12Z"
                stroke="#c4a466"
                strokeWidth="1.5"
              />
              <circle cx="12" cy="10" r="2.5" stroke="#c4a466" strokeWidth="1.5" />
            </svg>
            <span>{identity.location}</span>
          </div>
        </div>

        {/* Portrait column */}
        <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
          <div className="relative w-[78%] sm:w-[62%] lg:w-full max-w-sm">
            {/* Layered background frame */}
            <div className="absolute -inset-4 rounded-[2rem] border border-brass/25" />
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-t from-pasturedeep/40 via-transparent to-transparent -z-10" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border border-brass/30 rounded-full -z-10 hidden sm:block" />

            <div className="relative rounded-[1.75rem] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-ivory/10">
              <picture>
                <source
                  media="(max-width: 640px)"
                  srcSet={heroWebpSm}
                  type="image/webp"
                />
                <source
                  media="(max-width: 1024px)"
                  srcSet={heroWebpMd}
                  type="image/webp"
                />
                <source srcSet={heroWebp} type="image/webp" />
                <img
                  src={heroJpg}
                  srcSet={`${heroJpgSm} 407w, ${heroJpgMd} 610w, ${heroJpg} 814w`}
                  sizes="(max-width: 640px) 60vw, (max-width: 1024px) 45vw, 420px"
                  alt="Dr. Muhammad Saddique, DVM, Poultry Production and Health Specialist"
                  className="w-full h-full object-cover"
                  width="814"
                  height="1086"
                  fetchpriority="high"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 lg:left-6 lg:translate-x-0 bg-charcoal/90 backdrop-blur-md border border-brass/20 rounded-lg px-5 py-3 text-center lg:text-left shadow-xl">
              <p className="font-display text-2xl text-brass leading-none">20+</p>
              <p className="text-[0.65rem] tracking-[0.18em] uppercase text-ivory/60 mt-1">
                Years in Poultry
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
