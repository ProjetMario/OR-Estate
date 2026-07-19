import { MotionWrapper } from "../utils/MotionWrapper.jsx";
import PropertyCard from "./PropertyCard.jsx";

export default function PropertyGrid({
  properties = [],
  maxCards = null,
  sectionTitle = "",
  sectionLabel = "",
  showSeeMore = false,
  seeMoreHref = "/properties",
}) {
  const visibleProperties = maxCards ? properties.slice(0, maxCards) : properties;

  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-10 section-padding">
      {/* Section header */}
      {(sectionLabel || sectionTitle) && (
        <div className="mb-12">
          {sectionLabel && (
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C7A66A] font-medium block mb-3">
              {sectionLabel}
            </span>
          )}
          {sectionTitle && (
            <h2 className="font-heading text-3xl md:text-4xl font-normal text-[#1A1A1A]">
              {sectionTitle}
            </h2>
          )}
        </div>
      )}

      {/* Disclaimer */}
      <p className="text-xs text-gray-400 font-light italic mb-8">
        The properties shown below are illustrative examples only and do not represent current listings or active sales.
      </p>

      {/* Grid */}
      <MotionWrapper
        type="fade-up"
        isContainer
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
      >
        {visibleProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </MotionWrapper>

      {/* See more button */}
      {showSeeMore && properties.length > (maxCards || 0) && (
        <div className="flex justify-center mt-14">
          <a href={seeMoreHref} className="btn-outline">
            View All Properties
          </a>
        </div>
      )}
    </section>
  );
}
