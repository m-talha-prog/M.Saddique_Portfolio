import aboutWebp from "../assets/images/portrait-about.webp";
import aboutJpg from "../assets/images/portrait-about.jpg";
import aboutWebpMd from "../assets/images/portrait-about-md.webp";
import aboutJpgMd from "../assets/images/portrait-about-md.jpg";
import useReveal from "../hooks/useReveal";
import { aboutParagraphs } from "../data/profile";

export default function About() {
  const textRef = useReveal();
  const imgRef = useReveal();

  return (
    <section id="about" className="relative bg-obsidian py-24 md:py-32">
      <div className="mx-auto max-w-content section-pad grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-20 items-center">
        <div ref={imgRef} className="reveal order-2 lg:order-1">
          <div className="relative max-w-sm mx-auto lg:mx-0">
            <div className="absolute -inset-3 border border-pasture/60 rounded-2xl -z-10" />
            <div className="rounded-2xl overflow-hidden ring-1 ring-ivory/10">
              <picture>
                <source srcSet={aboutWebpMd} type="image/webp" media="(max-width: 768px)" />
                <source srcSet={aboutWebp} type="image/webp" />
                <img
                  src={aboutJpg}
                  srcSet={`${aboutJpgMd} 800w, ${aboutJpg} 1000w`}
                  sizes="(max-width: 768px) 80vw, 420px"
                  alt="Dr. Muhammad Saddique, poultry production and health specialist"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width="800"
                  height="800"
                />
              </picture>
            </div>
          </div>
        </div>

        <div ref={textRef} className="reveal order-1 lg:order-2">
          <p className="eyebrow mb-5">About</p>
          <h2 className="section-title mb-8">Experience Built on the Farm Floor</h2>
          <div className="space-y-5">
            {aboutParagraphs.map((p, i) => (
              <p key={i} className="text-ivory/70 text-base md:text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
