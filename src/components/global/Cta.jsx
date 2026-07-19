import { MotionWrapper } from "../utils/MotionWrapper.jsx";

export default function Cta({ data = {} }) {
  const { label, title, description, placeholder, button, count, note } = data;

  return (
    <MotionWrapper type="fade-up" className="w-full section-padding" as="section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="bg-[#1A1A1A] px-8 py-16 md:px-16 md:py-20 flex flex-col items-center text-center">
          {label && (
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C7A66A] font-medium block mb-4">
              {label}
            </span>
          )}
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-normal text-white mb-4 max-w-2xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm font-light text-white/60 mb-8 max-w-md">
              {description}
            </p>
          )}
          <form method="POST" action="/api/subscribe" className="flex flex-col sm:flex-row w-full max-w-md gap-3 mb-4">
            <input
              type="email"
              placeholder={placeholder}
              className="flex-1 px-5 py-3.5 bg-white/10 border border-white/20 text-white text-sm font-light placeholder:text-white/40 focus:outline-none focus:border-[#C7A66A] transition-colors"
              required
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-[#C7A66A] text-white text-xs font-medium uppercase tracking-widest hover:bg-[#A8884F] transition-colors duration-300"
            >
              {button}
            </button>
          </form>
          {count && note && (
            <span className="text-xs text-white/40 font-light">
              {count} {note}
            </span>
          )}
        </div>
      </div>
    </MotionWrapper>
  );
}
