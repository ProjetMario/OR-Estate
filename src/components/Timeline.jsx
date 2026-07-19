import { MotionWrapper, MotionChild } from "./utils/MotionWrapper.jsx";

export default function Timeline({ items = [] }) {
  return (
    <MotionWrapper type="fade-up" isContainer className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#E8E5E0] md:-translate-x-px" />

      <div className="flex flex-col gap-12 md:gap-16">
        {items.map((item, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <MotionChild
              key={item.year}
              className={`relative flex flex-col md:flex-row ${
                isEven ? "md:flex-row" : "md:flex-row-reverse"
              } items-start md:items-center gap-4 md:gap-0`}
            >
              {/* Content */}
              <div className={`pl-12 md:pl-0 md:w-1/2 ${isEven ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"}`}>
                <span className="text-[#C7A66A] font-heading text-2xl md:text-3xl font-normal">
                  {item.year}
                </span>
                <h3 className="text-base md:text-lg font-medium text-[#1A1A1A] mt-1">
                  {item.title}
                </h3>
                <p className="text-sm font-light text-gray-500 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 top-1 md:top-1/2 w-3 h-3 -translate-x-1/2 md:-translate-y-1/2 rounded-full bg-[#C7A66A] border-2 border-[#FAFAF8]" />

              {/* Spacer for the other side */}
              <div className="hidden md:block md:w-1/2" />
            </MotionChild>
          );
        })}
      </div>
    </MotionWrapper>
  );
}
