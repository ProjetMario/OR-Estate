import { MotionWrapper } from "./utils/MotionWrapper.jsx";

/**
 * @param {{ data: { sections: Array<{title: string, content: string[]}>, updated: string } }} props
 */
export default function TwoColumnLayout({ data }) {
  const sections = data?.sections || [];
  const updated = data?.updated || "";

  return (
    <MotionWrapper type="fade-up" className="max-w-7xl mx-auto px-6 md:px-10 pb-20" as="section">
      <div className="flex flex-col gap-12">
        {sections.map((section, idx) => (
          <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 border-b border-[#E8E5E0] pb-10">
            <div className="md:col-span-1">
              <h2 className="text-sm font-medium text-[#1A1A1A]">{section.title}</h2>
            </div>
            <div className="md:col-span-2">
              {section.content.map((para, pIdx) => (
                <p key={pIdx} className="text-sm font-light text-gray-500 leading-relaxed mb-3 last:mb-0">
                  {para}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </MotionWrapper>
  );
}
