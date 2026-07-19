import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer({ data = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { links = [], social = [] } = data;

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full py-16 md:py-24 border-t border-[#E8E5E0]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <a href="/" className="block mb-4">
              <img src="/logo.svg" alt="Or Estates" className="h-10 w-auto" />
            </a>
            <p className="text-sm font-light text-gray-500 leading-relaxed max-w-xs">
              {data.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 md:col-start-6">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C7A66A] font-medium block mb-4">
              Navigation
            </span>
            <nav className="flex flex-col gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-light text-gray-500 hover:text-[#1A1A1A] transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-3 md:col-start-10">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C7A66A] font-medium block mb-4">
              Contact
            </span>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-500">
              {data.address && <span>{data.address}</span>}
              {data.email && <a href={`mailto:${data.email}`} className="hover:text-[#1A1A1A] transition-colors">{data.email}</a>}
              {data.phone && <a href={`tel:${data.phone}`} className="hover:text-[#1A1A1A] transition-colors">{data.phone}</a>}
            </div>
            {social.length > 0 && (
              <div className="flex gap-4 mt-6">
                {social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-widest text-gray-400 hover:text-[#C7A66A] transition-colors duration-300"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[#E8E5E0] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-gray-400 font-light">
            {data.copyright || `© ${new Date().getFullYear()} Or Estates. All rights reserved.`}
          </span>
          <div className="flex flex-wrap gap-4 sm:gap-6 text-xs text-gray-400 font-light">
            {(data.legalLinks || []).map((link) => (
              <a key={link.href} href={link.href} className="hover:text-[#1A1A1A] transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
