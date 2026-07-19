import { MotionWrapper, MotionChild } from "../utils/MotionWrapper.jsx";

export default function Stats({ data = [] }) {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-10">
      <hr className="border-t border-[#E8E5E0]" />
      <MotionWrapper type="fade-up" isContainer className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#E8E5E0]">
        {data.map((stat) => (
          <MotionChild key={stat.label} className="flex flex-col items-center justify-center py-12 md:py-16 px-4 text-center">
            <span className="font-heading text-3xl md:text-5xl font-normal text-[#C7A66A]">
              {stat.value}
            </span>
            <span className="text-[11px] font-light text-gray-400 mt-3 uppercase tracking-[0.15em]">
              {stat.label}
            </span>
          </MotionChild>
        ))}
      </MotionWrapper>
      <hr className="border-t border-[#E8E5E0]" />
    </section>
  );
}
