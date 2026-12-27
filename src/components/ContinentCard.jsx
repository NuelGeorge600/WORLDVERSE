import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function ContinentCard({ continent, countryCount }) {
  if (!continent) {
    return null;
  }

  const count =
    typeof countryCount === "number"
      ? countryCount
      : continent.countryCount;

  return (
    <Link
      to={`/region/${encodeURIComponent(continent.name)}`}
      className="group relative block min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#172633] transition-all duration-500 hover:-translate-y-2 hover:border-[#D6A85F]/60"
      aria-label={`Explore ${continent.name}`}
    >
      <img
        src={continent.image}
        alt={`${continent.name} landscape`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-[#101820]/55 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full border border-[#D6A85F]/40 bg-[#101820]/70 px-3 py-1 text-xs font-medium text-[#D6A85F] backdrop-blur-sm">
            {count} countries
          </span>

          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-[#D6A85F] group-hover:bg-[#D6A85F] group-hover:text-[#101820]">
            <ArrowUpRight size={20} />
          </span>
        </div>

        <h3 className="mb-2 font-serif text-3xl font-semibold text-[#F2EDE3]">
          {continent.name}
        </h3>

        <p className="mb-4 text-sm leading-6 text-[#F2EDE3]/75">
          {continent.tagline}
        </p>

        <div className="flex items-center gap-2 text-sm font-medium text-[#D6A85F]">
          Explore continent
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

export default ContinentCard;
