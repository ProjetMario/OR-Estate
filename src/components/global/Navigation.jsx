import { useState, useEffect } from "react";

export default function Navigation({ data = {}, transparent = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { links = [], title } = data;

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  const navClass = transparent
    ? `fixed top-0 left-0 right-0 z-40 w-full transition-all duration-500 ${
        scrolled
          ? "bg-[#FAFAF8]/90 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`
    : "sticky top-0 z-40 w-full bg-[#FAFAF8]/90 backdrop-blur-md shadow-sm";

  const textColor = transparent && !scrolled ? "text-white" : "text-[#1A1A1A]";
  const linkColor = transparent && !scrolled ? "text-white/80 hover:text-white" : "text-gray-500 hover:text-[#1A1A1A]";

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between px-6 py-5 md:px-10 relative">
        {/* Logo */}
        <a href="/" className="relative z-10">
          <img
            src={transparent && !scrolled ? "/logo-white.svg" : "/logo.svg"}
            alt="Or Estates"
            className="h-8 md:h-10 w-auto transition-opacity duration-300"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[12px] uppercase tracking-[0.15em] font-light transition-colors duration-300 ${linkColor}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        {!open && (
          <button
            className="flex flex-col cursor-pointer justify-center items-center space-y-1.5 lg:hidden focus:outline-none relative z-10"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <span className={`block w-6 h-px transition-colors duration-300 ${transparent && !scrolled ? "bg-white" : "bg-[#1A1A1A]"}`} />
            <span className={`block w-6 h-px transition-colors duration-300 ${transparent && !scrolled ? "bg-white" : "bg-[#1A1A1A]"}`} />
          </button>
        )}
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 bg-[#FAFAF8] z-50 flex flex-col px-8 pt-6 lg:hidden">
          <div className="flex flex-row justify-between items-center py-2 mb-16">
            <a href="/" onClick={() => setOpen(false)}>
              <img src="/logo.svg" alt="Or Estates" className="h-8 w-auto" />
            </a>
            <button
              className="text-3xl cursor-pointer font-light text-[#1A1A1A] leading-none"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              &times;
            </button>
          </div>
          <nav className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-heading text-2xl sm:text-3xl font-normal text-[#1A1A1A] py-4 border-b border-[#E8E5E0] hover:text-[#C7A66A] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto pb-8">
            <a href="/contact" onClick={() => setOpen(false)} className="btn-gold w-full text-center">
              Contact Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
