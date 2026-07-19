import { MotionWrapper, MotionChild } from "../utils/MotionWrapper.jsx";

export default function Testimonials({ data = {} }) {
  const { label, items = [] } = data;

  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-10 section-padding">
      {label && (
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#C7A66A] font-medium block mb-10">
          {label}
        </span>
      )}
      <MotionWrapper type="fade-up" isContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item, idx) => (
          <MotionChild key={idx} className="flex flex-col justify-between gap-8 border border-[#E8E5E0] p-8 md:p-10">
            <p className="font-heading text-lg md:text-xl font-normal text-[#1A1A1A] leading-relaxed italic">
              &ldquo;{item.quote}&rdquo;
            </p>
            <div className="flex flex-col gap-1 border-t border-[#E8E5E0] pt-5">
              <span className="text-sm font-medium text-[#1A1A1A]">{item.name}</span>
              <span className="text-xs font-light text-gray-400">{item.role}</span>
            </div>
          </MotionChild>
        ))}
      </MotionWrapper>
    </section>
  );
}
