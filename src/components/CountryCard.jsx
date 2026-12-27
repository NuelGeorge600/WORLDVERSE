
import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Users } from "lucide-react";

const formatPopulation = (population) => {
  if (
    population === null ||
    population === undefined ||
    !Number.isFinite(Number(population))
  ) {
    return "Population unavailable";
  }

  return new Intl.NumberFormat("en-US").format(
    Number(population)
  );
};

const getCapital = (capital) => {
  if (Array.isArray(capital)) {
    return capital.length > 0
      ? capital.join(", ")
      : "Capital unavailable";
  }

  return typeof capital === "string" && capital.trim()
    ? capital
    : "Capital unavailable";
};

function CountryCard({ country }) {
  if (!country) {
    return null;
  }

  const countryCode = country.alpha3Code;

  if (!countryCode) {
    return null;
  }

  const countryName =
    country.name?.trim() || "Unknown country";

  const flag =
    country.flags?.svg ||
    country.flags?.png ||
    null;

  const flagEmoji = country.flag || "🌍";

  return (
    <Link
      to={`/country/${encodeURIComponent(countryCode)}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#172633] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A85F]/50 hover:shadow-xl hover:shadow-black/20"
      aria-label={`View ${countryName} country profile`}
    >
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[#101820]">
        {flag ? (
          <img
            src={flag}
            alt={`Flag of ${countryName}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span
            className="text-7xl"
            role="img"
            aria-label={`${countryName} flag`}
          >
            {flagEmoji}
          </span>
        )}

        <span className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-[#101820]/85 px-3 py-1 text-xs text-[#D6A85F] backdrop-blur-sm">
          {country.region || "Region unavailable"}
        </span>

        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#101820]/80 text-[#F2EDE3] transition-colors group-hover:bg-[#D6A85F] group-hover:text-[#101820]">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-3 font-serif text-xl font-semibold text-[#F2EDE3]">
          {countryName}
        </h3>

        <div className="mb-3 flex items-center gap-2 text-sm text-[#A6B4BD]">
          <MapPin size={16} className="shrink-0 text-[#D6A85F]" />
          <span>{getCapital(country.capital)}</span>
        </div>

        <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-[#A6B4BD]">
          <Users size={16} className="shrink-0 text-[#D6A85F]" />
          <span>{formatPopulation(country.population)}</span>
        </div>

        <div className="mt-4 text-sm font-medium text-[#D6A85F]">
          View country profile →
        </div>
      </div>
    </Link>
  );
}

export default CountryCard;
