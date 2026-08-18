import useReveal from "../hooks/useReveal";
import { education, certifications, internationalTraining } from "../data/profile";

export default function Credentials() {
  const headerRef = useReveal();
  const eduRef = useReveal();
  const certRef = useReveal();
  const intlRef = useReveal();

  return (
    <section id="credentials" className="relative bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-content section-pad">
        <div ref={headerRef} className="reveal max-w-2xl mb-16 md:mb-20">
          <p className="eyebrow mb-5">Credentials</p>
          <h2 className="section-title">Education, Certification &amp; Training</h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16">
          {/* Education */}
          <div ref={eduRef} className="reveal">
            <h3 className="text-xs tracking-[0.18em] uppercase text-brass mb-6">Education</h3>
            <div className="border border-ivory/10 rounded-xl p-8 bg-obsidian/40">
              <p className="text-xs text-ivory/45 mb-3">{education.period}</p>
              <h4 className="font-display text-2xl text-ivory leading-snug">
                Doctor of Veterinary Medicine
              </h4>
              <p className="mt-3 text-sm text-ivory/60">{education.institution}</p>
              <p className="mt-4 text-sm text-brass/80 font-medium">{education.degree}</p>
            </div>

            {/* International training */}
            <div ref={intlRef} className="reveal mt-10">
              <h3 className="text-xs tracking-[0.18em] uppercase text-brass mb-6">
                Professional Training Beyond Borders
              </h3>
              <div className="flex items-center gap-4 border border-ivory/10 rounded-xl p-6 bg-obsidian/40">
                <div className="flex items-center gap-2 font-display text-lg text-ivory shrink-0">
                  <span>Pakistan</span>
                  <span className="text-brass" aria-hidden="true">
                    &rarr;
                  </span>
                  <span>Thailand</span>
                </div>
                <span className="hidden sm:block w-px h-8 bg-ivory/10" />
                <p className="text-sm text-ivory/60">{internationalTraining.program}</p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div ref={certRef} className="reveal">
            <h3 className="text-xs tracking-[0.18em] uppercase text-brass mb-6">
              Certifications &amp; Training
            </h3>
            <ul className="space-y-4">
              {certifications.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-4 border border-ivory/10 rounded-xl p-5 bg-obsidian/40 hover:border-brass/30 transition-colors duration-300"
                >
                  <span className="mt-1 w-2 h-2 rounded-full bg-brass shrink-0" />
                  <span className="text-sm md:text-base text-ivory/80">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
