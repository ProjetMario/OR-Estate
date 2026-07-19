import { MotionWrapper, MotionChild } from "../utils/MotionWrapper.jsx";

export default function Features({ data = {} }) {
  const { label, title, items = [] } = data;

  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-10 section-padding">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
        {label && (
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#C7A66A] font-medium">
            {label}
          </span>
        )}
        {title && (
          <h2 className="font-heading text-3xl md:text-4xl font-normal text-[#1A1A1A] md:text-right max-w-lg">
            {title}
          </h2>
        )}
      </div>
      <MotionWrapper type="fade-up" isContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E8E5E0]">
        {items.map((item, idx) => (
          <MotionChild key={idx} className="flex flex-col gap-3 bg-[#FAFAF8] p-8 md:p-10">
            <span className="text-[11px] text-[#C7A66A] font-medium tracking-widest">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <h3 className="text-base font-medium text-[#1A1A1A]">{item.title}</h3>
            <p className="text-sm font-light text-gray-500 leading-relaxed">{item.description}</p>
          </MotionChild>
        ))}
      </MotionWrapper>
    </section>
  );
}
