import { getCountryContent } from "../data/countryContent.js";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Globe2,
  MapPin,
  Users,
  Languages,
  Coins,
  Clock,
  Phone,
  Ruler,
  ExternalLink,
  BookOpen
} from "lucide-react";

import {
  fetchCountryByCode,
  fetchAllCountries,
  getNeighbouringCountries
} from "../services/countriesApi.js";

import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";

const formatNumber = (value) => {
  const number = Number(value);

  return Number.isFinite(number) && number >= 0
    ? number.toLocaleString("en-US")
    : "Information unavailable";
};

const displayValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Information unavailable";
  }

  if (Array.isArray(value)) {
    return value.length ? value.join(", ") : "Information unavailable";
  }

  return String(value);
};

const getNativeName = (country) => {
  const native = country?.nativeName;

  if (!native) {
    return country?.name?.nativeName || null;
  }

  if (typeof native === "string") {
    return native;
  }

  if (typeof native === "object") {
    return Object.values(native)
      .map((item) =>
        typeof item === "string"
          ? item
          : item?.common || item?.official || item?.name
      )
      .filter(Boolean)
      .join(", ") || null;
  }

  return null;
};

const getLanguages = (country) => {
  const languages = country?.languages;

  if (!languages) return "Information unavailable";

  if (Array.isArray(languages)) {
    return languages
      .map((language) =>
        typeof language === "string"
          ? language
          : language.name || language.nativeName
      )
      .filter(Boolean)
      .join(", ") || "Information unavailable";
  }

  if (typeof languages === "object") {
    return Object.values(languages)
      .map((language) =>
        typeof language === "string"
          ? language
          : language?.name
      )
      .filter(Boolean)
      .join(", ") || "Information unavailable";
  }

  return String(languages);
};

const getCurrencies = (country) => {
  const currencies = country?.currencies;

  if (!currencies) return "Information unavailable";

  if (Array.isArray(currencies)) {
    return currencies
      .map((currency) => {
        if (typeof currency === "string") return currency;

        if (currency && typeof currency === "object") {
          return [
            currency.name,
            currency.code ? `(${currency.code})` : ""
          ].filter(Boolean).join(" ");
        }

        return null;
      })
      .filter(Boolean)
      .join(", ") || "Information unavailable";
  }

  return typeof currencies === "object"
    ? Object.values(currencies)
        .map((currency) =>
          typeof currency === "string"
            ? currency
            : currency?.name
        )
        .filter(Boolean)
        .join(", ") || "Information unavailable"
    : String(currencies);
};

function InformationCard({ icon: Icon, title, value }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#172633] p-5">
      <div className="mb-3 flex items-center gap-3">
        <Icon size={19} className="text-[#D6A85F]" />
        <h3 className="text-sm font-medium text-[#A6B4BD]">
          {title}
        </h3>
      </div>

      <p className="break-words text-base font-semibold text-[#F2EDE3]">
        {value}
      </p>
    </div>
  );
}

function CountryPage() {
  const { code } = useParams();

  const [country, setCountry] = useState(null);
  const [neighbours, setNeighbours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadCountry = async () => {
      setLoading(true);
      setError("");
      setCountry(null);
      setNeighbours([]);

      try {
        const countryData = await fetchCountryByCode(
          code,
          { signal: controller.signal }
        );

        if (controller.signal.aborted) return;

        setCountry(countryData);

        try {
  const allCountries = await fetchAllCountries({
    signal: controller.signal
  });

  if (controller.signal.aborted) return;

  const neighbouringCountries = getNeighbouringCountries(
    countryData,
    allCountries
  );

  setNeighbours(neighbouringCountries);
} catch (neighbourError) {
  if (neighbourError.name === "AbortError") return;

  // Keep the country profile available even if
  // neighbouring-country information cannot load.
  setNeighbours([]);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err.message || "Unable to retrieve this country's information."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    if (code) {
      loadCountry();
    } else {
      setError("A country code was not provided.");
      setLoading(false);
    }

    return () => controller.abort();
  }, [code, retryCount]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#101820] px-6 py-32">
        <LoadingState message="Discovering country information..." />
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-[#101820] px-6 py-32">
        <div className="mx-auto max-w-3xl">
          <ErrorState
            message={error}
            onRetry={() => setRetryCount((count) => count + 1)}
          />

          <div className="mt-8 text-center">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 text-sm text-[#D6A85F]"
            >
              <ArrowLeft size={17} />
              Return to Explore
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!country) {
    return (
      <main className="min-h-screen bg-[#101820] px-6 py-32 text-center text-[#F2EDE3]">
        <Globe2
          size={48}
          className="mx-auto mb-5 text-[#D6A85F]"
        />

        <h1 className="mb-4 font-serif text-3xl">
          Country Not Found
        </h1>

        <p className="mb-8 text-[#A6B4BD]">
          We couldn't find the requested country.
        </p>

        <Link
          to="/explore"
          className="rounded-full bg-[#D6A85F] px-6 py-3 font-semibold text-[#101820]"
        >
          Back to Explore
        </Link>
      </main>
    );
  }

const educationalContent = getCountryContent(
  country.alpha3Code
);
  
  const flag =
    country.flags?.svg ||
    country.flags?.png ||
    null;

  const countryName =
    country.name?.common ||
    country.name ||
    "Unknown country";

  const nativeName = getNativeName(country);

  const area = country.area
    ? `${formatNumber(country.area)} km²`
    : "Information unavailable";

  const populationDensity = country.populationDensity
    ? `${formatNumber(country.populationDensity)} people/km²`
    : "Information unavailable";

  const topLevelDomain = displayValue(country.topLevelDomain);

  const callingCodes = displayValue(country.callingCodes);

  const timezones = displayValue(country.timezones);

  return (
    <main className="min-h-screen bg-[#101820] text-[#F2EDE3]">

      {/* COUNTRY HERO */}
      <section className="border-b border-white/10 bg-[#14212B]">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-32">

          <Link
            to="/explore"
            className="mb-12 inline-flex items-center gap-2 text-sm text-[#A6B4BD] transition hover:text-[#D6A85F]"
          >
            <ArrowLeft size={17} />
            Back to Explore
          </Link>

          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A85F]">
                Country profile
              </p>

              <h1 className="mb-5 font-serif text-4xl font-bold md:text-6xl">
                {countryName}
              </h1>

              <p className="mb-5 text-[#A6B4BD]">
                {displayValue(country.region)}
                {country.subregion
                  ? ` · ${country.subregion}`
                  : ""}
              </p>

              <div className="flex flex-wrap gap-3 text-sm">
                <span className="rounded-full border border-white/10 px-4 py-2">
                  {displayValue(country.alpha3Code)}
                </span>

                {country.alpha2Code && (
                  <span className="rounded-full border border-white/10 px-4 py-2">
                    {country.alpha2Code}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-center">
              {flag ? (
                <img
                  src={flag}
                  alt={`Flag of ${countryName}`}
                  className="max-h-44 w-64 rounded-lg border border-white/10 object-contain shadow-2xl"
                />
              ) : (
                <div className="flex h-36 w-56 items-center justify-center rounded-xl border border-white/10 bg-[#172633] text-6xl">
                  {country.flag || "🌍"}
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* COUNTRY OVERVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
            National overview
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            About {countryName}
          </h2>

          {nativeName && (
            <p className="mt-4 text-sm text-[#A6B4BD]">
              Native name: {displayValue(nativeName)}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <InformationCard
            icon={MapPin}
            title="Capital"
            value={getCapital(country)}
          />

          <InformationCard
            icon={Globe2}
            title="Region"
            value={displayValue(country.region)}
          />

          <InformationCard
            icon={Globe2}
            title="Subregion"
            value={displayValue(country.subregion)}
          />

          <InformationCard
            icon={Users}
            title="Population"
            value={formatNumber(country.population)}
          />

          <InformationCard
            icon={Ruler}
            title="Area"
            value={area}
          />

          <InformationCard
            icon={Users}
            title="Population density"
            value={populationDensity}
          />

          <InformationCard
            icon={Languages}
            title="Languages"
            value={getLanguages(country)}
          />

          <InformationCard
            icon={Coins}
            title="Currencies"
            value={getCurrencies(country)}
          />

            <InformationCard
            icon={Clock}
            title="Time zones"
            value={timezones}
          />

          <InformationCard
            icon={Phone}
            title="Calling codes"
            value={callingCodes}
          />

          <InformationCard
            icon={Globe2}
            title="Country status"
            value="Country profile"
          />

        </div>
      </section>

            {/* COUNTRY EDUCATIONAL CONTENT */}
      {educationalContent && (
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
              Country knowledge
            </span>

            <h2 className="mt-3 font-serif text-3xl font-bold text-[#F2EDE3] md:text-4xl">
              Understanding {educationalContent.name}
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#A6B4BD]">
              Explore the country's government, education, healthcare,
              innovation, research, economy and cultural heritage.
            </p>

            <p className="mt-3 text-xs text-[#A6B4BD]">
              Profile last verified: {educationalContent.lastVerified}
            </p>
          </div>

          <div className="space-y-6">
            {educationalContent.sections.map((section) => (
              <article
                key={section.title}
                className="rounded-2xl border border-[#345B55] bg-[#172633] p-6"
              >
          
    Understanding {educationalContent.name}
  </h2>

  <p className="mt-4 text-sm leading-7 text-[#A6B4BD]">
    Explore the country's government, education, healthcare,
    innovation, research, economy and cultural heritage.
  </p>

  <p className="mt-3 text-xs text-[#A6B4BD]">
    Profile last verified: {educationalContent.lastVerified}
  </p>
</div>

   <div className="space-y-6">
      {educationalContent.sections.map((section, index) => (
        <article
          key={section.id}
          className="rounded-2xl border border-white/10 bg-[#172633] p-6 md:p-8"
        >
          <div className="mb-5 flex items-start gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D6A85F]/40 text-sm font-semibold text-[#D6A85F]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="pt-1 font-serif text-xl font-bold text-[#F2EDE3] md:text-2xl">
              {section.title}
            </h3>
          </div>

          <p className="mb-6 text-sm leading-8 text-[#A6B4BD]">
            {section.description}
          </p>

          {section.facts && (
            <div className="mb-6 grid gap-3 sm:grid-cols-2">
              {section.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-white/10 bg-[#101820]/60 p-4"
                >
                  <p className="mb-2 text-xs text-[#D6A85F]">
                    {fact.label}
                  </p>
                  <p className="text-sm leading-6 text-[#F2EDE3]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {section.topics && (
            <div className="mb-6">
              <h4 className="mb-3 text-sm font-semibold text-[#F2EDE3]">
                Key areas
              </h4>

              <ul className="grid gap-3 sm:grid-cols-2">
                {section.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex gap-3 text-sm leading-6 text-[#A6B4BD]"
                  >
                    <span className="text-[#D6A85F]">◆</span>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {section.examples && (
            <div className="mb-6">
              <h4 className="mb-3 text-sm font-semibold text-[#F2EDE3]">
                Examples
              </h4>
              <div className="flex flex-wrap gap-2">
                {section.examples.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-2 text-xs text-[#A6B4BD]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {section.institutions && (
            <div className="mb-6">
              <h4 className="mb-3 text-sm font-semibold text-[#F2EDE3]">
                Key institutions
              </h4>
              <ul className="space-y-2">
                {section.institutions.map((institution) => (
                  <li
                    key={institution}
                    className="text-sm text-[#A6B4BD]"
                  >
                    • {institution}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {section.heritageExamples && (
            <div className="mb-6">
              <h4 className="mb-3 text-sm font-semibold text-[#F2EDE3]">
                Cultural heritage examples
              </h4>
              <div className="flex flex-wrap gap-2">
                {section.heritageExamples.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#D6A85F]/30 bg-[#D6A85F]/5 px-3 py-2 text-xs text-[#D6A85F]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {section.note && (
            <div className="rounded-xl border-l-2 border-[#D6A85F] bg-[#101820]/60 p-4">
              <p className="text-xs font-semibold text-[#D6A85F]">
                Additional information
              </p>
              <p className="mt-2 text-sm leading-7 text-[#A6B4BD]">
                {section.note}
              </p>
            </div>
          )}

          {section.sources && (
            <div className="mt-6 border-t border-white/10 pt-5">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#A6B4BD]">
                Sources and further reading
              </h4>

              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {section.sources.map((source) => (
                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#D6A85F] underline underline-offset-4 transition hover:text-[#F2EDE3]"
                  >
                    {source.name} ↗
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      ))}
    </div>
  </section>
)}

      
      {/* NEIGHBOURING COUNTRIES */}
      <section className="border-y border-white/10 bg-[#14212B]">
        <div className="mx-auto max-w-7xl px-6 py-16">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
            Regional connections
          </p>

          <h2 className="mb-5 font-serif text-3xl md:text-4xl">
            Neighbouring Countries
          </h2>

          <p className="mb-8 max-w-2xl text-sm leading-7 text-[#A6B4BD]">
            Discover countries that share a land border with {countryName}.
            Select a country to explore its profile.
          </p>

          {neighbours.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {neighbours.map((neighbour) => (
                <Link
                  key={neighbour.alpha3Code}
                  to={`/country/${encodeURIComponent(neighbour.alpha3Code)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#172633] px-5 py-3 text-sm transition hover:border-[#D6A85F]/60 hover:text-[#D6A85F]"
                >
                  {neighbour.name}
                  <ExternalLink size={14} />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#A6B4BD]">
              No neighbouring countries are listed in the available API data.
            </p>
          )}

        </div>
      </section>

      {/* RETURN TO EXPLORATION */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="rounded-2xl border border-[#D6A85F]/20 bg-[#172633] p-8 md:p-12">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>
              <BookOpen
                size={28}
                className="mb-5 text-[#D6A85F]"
              />

              <h2 className="mb-3 font-serif text-2xl md:text-3xl">
                Continue exploring the world
              </h2>

              <p className="max-w-xl text-sm leading-7 text-[#A6B4BD]">
                Return to the country directory to discover more countries,
                cultures and geographical regions.
              </p>
            </div>

            <Link
              to="/explore"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D6A85F] px-7 py-4 text-sm font-bold text-[#101820] transition hover:bg-[#E6BE80]"
            >
              Explore countries
              <ExternalLink size={17} />
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}

export default CountryPage;
