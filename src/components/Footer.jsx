import { navLinks, identity } from "../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  const handleClick = (href) => (e) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="relative bg-obsidian border-t border-ivory/10">
      <div className="mx-auto max-w-content section-pad py-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <p className="font-display text-2xl text-ivory">{identity.name}</p>
            <p className="mt-2 text-xs tracking-[0.14em] uppercase text-ivory/45">
              {identity.credential} | {identity.title}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-ivory/55">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleClick(link.href)}
                className="hover:text-brass transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brass transition-colors"
            >
              LinkedIn
            </a>
          </nav>
        </div>

        <div className="hairline mt-10 pt-6 text-center md:text-left">
          <p className="text-xs text-ivory/35">
            &copy; {year} Dr. Muhammad Saddique. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
