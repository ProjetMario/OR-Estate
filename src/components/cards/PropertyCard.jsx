import { MotionChild } from "../utils/MotionWrapper.jsx";

export default function PropertyCard({ property }) {
  return (
    <MotionChild className="group block">
      <a href={`/properties/${property.slug}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[4/5]">
          <img
            loading="lazy"
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Type badge */}
          <span className="absolute top-4 left-4 px-3 py-1.5 bg-[#1A1A1A]/80 backdrop-blur-sm text-[10px] uppercase tracking-widest text-[#D4B97A]">
            {property.type}
          </span>
        </div>

        {/* Details */}
        <div className="pt-5 pb-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] uppercase tracking-widest text-[#C7A66A] font-medium">
              {property.city}
            </span>
            {property.country && (
              <>
                <span className="text-gray-300">—</span>
                <span className="text-[11px] uppercase tracking-widest text-gray-400">
                  {property.country}
                </span>
              </>
            )}
          </div>

          <h3 className="font-heading text-lg md:text-xl text-[#1A1A1A] font-normal leading-snug mb-3">
            {property.title}
          </h3>

          <div className="flex items-center gap-4 text-[12px] text-gray-500 font-light">
            <span>{property.surfaceFormatted}</span>
            <span className="text-gray-300">|</span>
            <span>{property.bedrooms} bed{property.bedrooms > 1 ? "s" : ""}</span>
            <span className="text-gray-300">|</span>
            <span>{property.bathrooms} bath{property.bathrooms > 1 ? "s" : ""}</span>
          </div>

          <p className="mt-3 text-base md:text-lg font-heading text-[#C7A66A]">
            {property.priceFormatted}
          </p>

          <span className="inline-block mt-4 text-[11px] uppercase tracking-widest text-[#1A1A1A] border-b border-[#1A1A1A] pb-0.5 group-hover:border-[#C7A66A] group-hover:text-[#C7A66A] transition-colors duration-300">
            Discover
          </span>
        </div>
      </a>
    </MotionChild>
  );
}
