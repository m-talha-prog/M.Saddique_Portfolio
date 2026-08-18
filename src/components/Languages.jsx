import useReveal from "../hooks/useReveal";
import { languages } from "../data/profile";

export default function Languages() {
  const ref = useReveal();
  return (
    <section className="relative bg-obsidian border-t border-ivory/10">
      <div
        ref={ref}
        className="reveal mx-auto max-w-content section-pad py-12 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-10"
      >
        <p className="eyebrow shrink-0">Languages</p>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {languages.map((lang) => (
            <span key={lang} className="font-display text-xl text-ivory/80">
              {lang}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
