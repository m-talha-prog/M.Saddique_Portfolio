import { useEffect, useState } from "react";
import { navLinks } from "../data/profile";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleClick = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto max-w-content section-pad flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "rounded-full bg-charcoal/70 backdrop-blur-xl border border-ivory/10 py-2.5 px-6 lg:px-8 mx-4 lg:mx-auto shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
            : ""
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleClick("#home");
          }}
          className="font-display text-xl tracking-wide text-ivory"
        >
          M. Saddique<span className="text-brass">.</span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleClick(link.href);
              }}
              className="text-sm font-medium text-ivory/75 hover:text-brass transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            handleClick("#contact");
          }}
          className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-obsidian bg-brass px-5 py-2.5 rounded-full hover:bg-ivory transition-colors duration-300"
        >
          Let&rsquo;s Connect
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden relative w-9 h-9 flex flex-col justify-center items-center gap-1.5"
        >
          <span
            className={`block h-px w-6 bg-ivory transition-transform duration-300 ${
              open ? "rotate-45 translate-y-[3px]" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-ivory transition-transform duration-300 ${
              open ? "-rotate-45 -translate-y-[3px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-obsidian/98 backdrop-blur-xl transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="h-full flex flex-col items-start justify-center gap-8 section-pad">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleClick(link.href);
              }}
              className="font-display text-4xl text-ivory hover:text-brass transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleClick("#contact");
            }}
            className="mt-4 btn-primary"
          >
            Let&rsquo;s Connect
          </a>
        </nav>
      </div>
    </header>
  );
}
