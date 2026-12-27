import React, { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe2,
  BookOpen,
  Compass
} from "lucide-react";

import { getContinentByName } from "../data/continents.js";
import { getContinentContent } from "../data/continentContent.js";
import { fetchCountriesByContinent } from "../services/countriesApi.js";

import CountryCard from "../components/CountryCard.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";

function ContinentPage() {
  const { region } = useParams();

  const continent = getContinentByName(
    decodeURIComponent(region || "")
  );

  const content = continent
    ? getContinentContent(continent.id)
    : null;

  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const loadCountries = useCallback(async (signal) => {
    if (!continent) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await fetchCountriesByContinent(
        continent.name,
        { signal }
      );

      setCountries(data);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(
          err.message || "Unable to load countries for this continent."
        );
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }, [continent]);

  useEffect(() => {
    const controller = new AbortController();

    loadCountries(controller.signal);

    return () => controller.abort();
  }, [loadCountries, retryCount]);

  if (!continent || !content) {
    return (
      <main className="min-h-screen bg-[#101820] px-6 py-24 text-center text-[#F2EDE3]">
        <Globe2
          size={52}
          className="mx-auto mb-6 text-[#D6A85F]"
        />

        <h1 className="mb-4 font-serif text-3xl">
          Continent Not Found
        </h1>

        <p className="mx-auto mb-8 max-w-lg text-[#A6B4BD]">
          We couldn't find the continent you requested.
          Please return to the Explore page and select a continent.
        </p>

        <Link
          to="/explore"
          className="inline-flex items-center gap-2 rounded-full bg-[#D6A85F] px-6 py-3 font-semibold text-[#101820] transition hover:bg-[#E6BE80]"
        >
          <ArrowLeft size={18} />
          Back to Explore
        </Link>
      </main>
    );
  }

  const sections = [
    content.geography,
    content.history,
    content.peopleAndCulture,
    content.languages,
    content.educationAndResearch,
    content.healthcare,
    content.technology,
    content.manufacturingAndEconomy,
    content.developmentChallenges
  ];

  return (
    <main className="min-h-screen bg-[#101820] text-[#F2EDE3]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[420px] items-end overflow-hidden">
        <img
          src={continent.image}
          alt={`${continent.name} landscape`}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-[#101820]/65 to-[#101820]/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 pt-32">

          <Link
            to="/explore"
            className="mb-10 inline-flex items-center gap-2 text-sm text-[#F2EDE3]/80 transition hover:text-[#D6A85F]"
          >
            <ArrowLeft size={17} />
            Back to Explore
          </Link>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A85F]">
            Discover the world
          </p>

          <h1 className="mb-4 font-serif text-5xl font-bold md:text-7xl">
            {continent.name}
          </h1>

          <p className="max-w-2xl text-lg text-[#F2EDE3]/85 md:text-xl">
            {content.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-[#F2EDE3]/80">
            <span className="flex items-center gap-2">
              <Globe2 size={17} className="text-[#D6A85F]" />
              {loading ? "Loading countries..." : `${countries.length} independent countries`}
            </span>

            <span className="flex items-center gap-2">
              <BookOpen size={17} className="text-[#D6A85F]" />
              Educational guide
            </span>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
              Introduction
            </p>

            <h2 className="mb-6 font-serif text-3xl md:text-4xl">
              Understanding {continent.name}
            </h2>

            <p className="max-w-3xl text-base leading-8 text-[#A6B4BD]">
              {content.overview}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#172633] p-7">

            <div className="mb-5 flex items-center gap-3">
              <Compass size={24} className="text-[#D6A85F]" />

              <h3 className="font-serif text-xl">
                Explore this continent
              </h3>
            </div>

            <p className="mb-6 text-sm leading-7 text-[#A6B4BD]">
              Discover its geography, history, people, languages,
              education, healthcare, technology and economic activities.
            </p>

            <a
              href="#countries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D6A85F] hover:text-[#E6BE80]"
            >
              Explore countries
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>
      </section>

      {/* EDUCATIONAL SECTIONS */}
      <section className="border-y border-white/10 bg-[#14212B]">
        <div className="mx-auto max-w-7xl px-6 py-20">

          <div className="mb-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
              Knowledge and discovery
            </p>

            <h2 className="font-serif text-3xl md:text-4xl">
              Exploring {continent.name}
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-[#A6B4BD]">
              Learn about the different factors that shape this continent
              and the experiences of its countries and communities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {sections.map((section, index) => (
              <article
                key={section.title}
                className="rounded-2xl border border-white/10 bg-[#172633] p-7 transition duration-300 hover:border-[#D6A85F]/40"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#D6A85F]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <BookOpen
                    size={19}
                    className="text-[#A6B4BD]"
                  />
                </div>

                <h3 className="mb-4 font-serif text-2xl">
                  {section.title}
                </h3>

                <p className="mb-6 text-sm leading-7 text-[#A6B4BD]">
                  {section.description}
                </p>

                {section.topics && (
                  <div>
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#D6A85F]">
                      Key areas
                    </h4>

                    <ul className="space-y-2">
                      {section.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2 text-sm text-[#F2EDE3]/80"
                        >
                          <span className="mt-1 text-[#D6A85F]">•</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {section.examples && (
                  <div>
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#D6A85F]">
                      Language examples
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {section.examples.map((language) => (
                        <span
                          key={language}
                          className="rounded-full border border-white/10 bg-[#101820] px-3 py-2 text-xs text-[#F2EDE3]/80"
                        >
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* COUNTRY LIST */}
      <section
        id="countries"
        className="mx-auto max-w-7xl px-6 py-20"
      >

        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
              Country directory
            </p>

            <h2 className="font-serif text-3xl md:text-4xl">
              Countries in {continent.name}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#A6B4BD]">
              Explore individual country profiles and discover their
              people, geography, cultures and national information.
            </p>
          </div>

          {!loading && !error && (
            <span className="rounded-full border border-[#D6A85F]/30 px-4 py-2 text-sm text-[#D6A85F]">
              {countries.length} countries found
            </span>
          )}

        </div>

        {loading && (
          <LoadingState message={`Loading countries in ${continent.name}...`} />
        )}

        {!loading && error && (
          <ErrorState
            message={error}
            onRetry={() => setRetryCount((count) => count + 1)}
          />
        )}

        {!loading && !error && countries.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#172633] px-6 py-14 text-center">
            <Globe2
              size={40}
              className="mx-auto mb-5 text-[#D6A85F]"
            />

            <h3 className="mb-3 font-serif text-2xl">
              No countries available
            </h3>

            <p className="text-sm text-[#A6B4BD]">
              There are currently no matching country records to display.
            </p>
          </div>
        )}

        {!loading && !error && countries.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => (
              <CountryCard
                key={country.alpha3Code}
                country={country}
              />
            ))}
          </div>
        )}

      </section>

    </main>
  );
}

export default ContinentPage;
