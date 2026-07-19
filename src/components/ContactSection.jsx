import { MotionWrapper } from "./utils/MotionWrapper.jsx";

export default function ContactSection({ data = {} }) {
  const { label, title, description, details = [] } = data;

  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-10 section-padding">
      {label && (
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#C7A66A] font-medium block mb-4">
          {label}
        </span>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 mt-8">
        {/* Left: Info + Map */}
        <MotionWrapper type="fade-up" className="flex flex-col gap-8">
          {title && (
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight">
              {title}
            </h1>
          )}
          {description && (
            <p className="text-sm font-light text-gray-500 leading-relaxed max-w-md">
              {description}
            </p>
          )}
          {details.length > 0 && (
            <div className="flex flex-col gap-5 mt-2">
              {details.map((d, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <span className="text-[11px] text-[#C7A66A] uppercase tracking-[0.15em] font-medium">{d.label}</span>
                  <span className="text-sm font-light text-[#1A1A1A]">{d.value}</span>
                </div>
              ))}
            </div>
          )}
          {/* Map placeholder */}
          <div className="w-full aspect-[16/9] bg-[#E8E5E0] flex items-center justify-center mt-4">
            <span className="text-xs uppercase tracking-widest text-gray-400">Google Maps — 48 Avenue Montaigne, Paris</span>
          </div>
        </MotionWrapper>

        {/* Right: Form */}
        <MotionWrapper type="fade-up" as="form" method="POST" action="/api/contact" className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="first" className="text-[11px] text-gray-400 font-medium uppercase tracking-[0.15em]">First name</label>
              <input id="first" type="text" name="first" required className="px-5 py-3.5 border border-[#E8E5E0] text-sm font-light focus:outline-none focus:border-[#C7A66A] bg-transparent transition-colors" placeholder="Your first name" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="last" className="text-[11px] text-gray-400 font-medium uppercase tracking-[0.15em]">Last name</label>
              <input id="last" type="text" name="last" required className="px-5 py-3.5 border border-[#E8E5E0] text-sm font-light focus:outline-none focus:border-[#C7A66A] bg-transparent transition-colors" placeholder="Your last name" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[11px] text-gray-400 font-medium uppercase tracking-[0.15em]">Email</label>
            <input id="email" type="email" name="email" required className="px-5 py-3.5 border border-[#E8E5E0] text-sm font-light focus:outline-none focus:border-[#C7A66A] bg-transparent transition-colors" placeholder="your@email.com" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-[11px] text-gray-400 font-medium uppercase tracking-[0.15em]">Phone</label>
            <input id="phone" type="tel" name="phone" className="px-5 py-3.5 border border-[#E8E5E0] text-sm font-light focus:outline-none focus:border-[#C7A66A] bg-transparent transition-colors" placeholder="+33 6 00 00 00 00" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="subject" className="text-[11px] text-gray-400 font-medium uppercase tracking-[0.15em]">Subject</label>
            <select id="subject" name="subject" className="px-5 py-3.5 border border-[#E8E5E0] text-sm font-light focus:outline-none focus:border-[#C7A66A] bg-transparent transition-colors text-gray-500">
              <option value="">Select a subject</option>
              <option value="buying">Property Acquisition</option>
              <option value="selling">Selling a Property</option>
              <option value="valuation">Property Valuation</option>
              <option value="management">Property Management</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[11px] text-gray-400 font-medium uppercase tracking-[0.15em]">Message</label>
            <textarea id="message" name="message" required rows={5} className="px-5 py-3.5 border border-[#E8E5E0] text-sm font-light focus:outline-none focus:border-[#C7A66A] bg-transparent resize-none transition-colors" placeholder="Tell us about your project..." />
          </div>
          <button type="submit" className="self-start btn-primary mt-2">
            Send Message
          </button>
        </MotionWrapper>
      </div>
    </section>
  );
}
