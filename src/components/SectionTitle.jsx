import { MotionWrapper } from "./utils/MotionWrapper.jsx";

export default function SectionTitle({ label, title, align = "left", className = "" }) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <MotionWrapper type="fade-up" className={`flex flex-col ${alignClass} mb-12 ${className}`}>
      {label && (
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#C7A66A] font-medium block mb-3">
          {label}
        </span>
      )}
      {title && (
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight">
          {title}
        </h2>
      )}
    </MotionWrapper>
  );
}
