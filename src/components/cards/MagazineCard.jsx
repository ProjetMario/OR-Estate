import { MotionChild } from "../utils/MotionWrapper.jsx";

export default function MagazineCard({ article }) {
  return (
    <MotionChild className="group block">
      <a href={`/magazine/${article.slug}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[16/10]">
          <img
            loading="lazy"
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] uppercase tracking-widest text-[#1A1A1A]">
            {article.category}
          </span>
        </div>

        {/* Content */}
        <div className="pt-5">
          <span className="text-[11px] text-gray-400 font-light">
            {article.date} — {article.author}
          </span>
          <h3 className="font-heading text-lg md:text-xl text-[#1A1A1A] font-normal leading-snug mt-2 mb-2">
            {article.title}
          </h3>
          <p className="text-sm font-light text-gray-500 leading-relaxed line-clamp-2">
            {article.excerpt}
          </p>
          <span className="inline-block mt-4 text-[11px] uppercase tracking-widest text-[#1A1A1A] border-b border-[#1A1A1A] pb-0.5 group-hover:border-[#C7A66A] group-hover:text-[#C7A66A] transition-colors duration-300">
            Read More
          </span>
        </div>
      </a>
    </MotionChild>
  );
}
