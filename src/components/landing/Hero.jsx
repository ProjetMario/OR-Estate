import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const heroImage = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80";

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1.4, ease: "easeOut" }}
      className="relative w-full h-screen min-h-[600px] overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury property"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-12 h-px bg-gradient-to-r from-[#D4B97A] via-[#C7A66A] to-[#A8884F] mb-6"
        />

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-normal leading-tight max-w-5xl"
        >
          Exceptional Properties.
          <br />
          <span className="italic text-[#D4B97A]">French Art of Living.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          className="mt-6 text-sm sm:text-base text-white/80 font-light tracking-wide max-w-xl"
        >
          Curating the world's finest residences for discerning clients
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 mt-10"
        >
          <a
            href="/properties"
            className="px-8 py-4 bg-gradient-to-r from-[#D4B97A] via-[#C7A66A] to-[#A8884F] text-white text-xs font-medium uppercase tracking-widest hover:shadow-lg hover:shadow-[#C7A66A]/20 transition-all duration-300"
          >
            View Properties
          </a>
          <a
            href="/sell"
            className="px-8 py-4 border border-[#C7A66A] text-[#D4B97A] text-xs font-medium uppercase tracking-widest hover:bg-[#C7A66A]/10 transition-colors duration-300"
          >
            Estimate My Property
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#D4B97A]/80 text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#D4B97A] to-transparent animate-pulse" />
      </motion.div>
    </motion.section>
  );
}
