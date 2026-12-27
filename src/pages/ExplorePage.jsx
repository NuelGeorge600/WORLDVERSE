import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  X,
  Globe2,
  Compass,
  ArrowRight,
  BookOpen
} from "lucide-react";

import { continents } from "../data/continents.js";
import {
  fetchIndependentCountries,
  searchCountries
} from "../services/countriesApi.js";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ContinentCard from "../components/ContinentCard.jsx";
import CountryCard from "../components/CountryCard.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";

function ExplorePage() {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const loadCountries = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchIndependentCountries({ signal });

      if (!signal.aborted) {
        setCountries(data);
      }
    } catch (err) {
      if (err.name !== "AbortError" && !signal.aborted) {
        setError(
          err.message || "Unable to load the country directory."
        );
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    loadCountries(controller.signal);

    return () => controller.abort();
  }, [loadCountries, retryCount]);

  const filteredCountries = useMemo(() => {
    let results = searchCountries(countries, searchTerm);

    if (selectedRegion !== "All") {
      results = results.filter(
        (country) => country.region === selectedRegion
      );
    }

    return results;
  }, [countries, searchTerm, selectedRegion]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedRegion("All");
  };

  const filtersActive =
    searchTerm.trim() !== "" || selectedRegion !== "All";

  return (
    <div className="min-h-screen bg-[#101820] text-[#F2EDE3]">

      <Navbar />

      <main>

        {/* EXPLORE HERO */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#14212B]">

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#D6A85F]/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">

            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A85F]">
              <Compass size={17} />
              Your journey begins here
            </p>

            <h1 className="mb-6 max-w-4xl font-serif text-5xl font-bold leading-tight md:text-7xl">
              Explore the
              <span className="block text-[#D6A85F]">
                World Beyond Borders.
              </span>
            </h1>

            <p className="mb-10 max-w-2xl text-base leading-8 text-[#A6B4BD] md:text-lg">
              Discover countries, continents, cultures, people and
              geographical stories. Explore the world through
              knowledge and discovery.
            </p>

            <a
              href="#continents"
              className="inline-flex items-center gap-3 rounded-full bg-[#D6A85F] px-7 py-4 text-sm font-bold text-[#101820] transition hover:bg-[#E6BE80]"
            >
              Discover the continents
              <ArrowRight size={18} />
            </a>

          </div>
        </section>

        {/* CONTINENT EXPLORATION */}
        <section
          id="continents"
          className="mx-auto max-w-7xl px-6 py-20"
        >

          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
                Explore by continent
              </p>

              <h2 className="font-serif text-3xl md:text-5xl">
                Five regions. One world.
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A6B4BD]">
                Begin with a continent to discover its countries,
                geographical features, history, languages, people,
                education, healthcare and economic activities.
              </p>
            </div>

            <span className="flex items-center gap-2 text-sm text-[#A6B4BD]">
              <Globe2 size={18} className="text-[#D6A85F]" />
              Five continents
            </span>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {continents.map((continent) => {
              const count = countries.filter(
                (country) =>
                  country.region === continent.apiRegion &&
                  country.independent === true
              ).length;

              return (
                <ContinentCard
                  key={continent.id}
                  continent={continent}
                  countryCount={count}
                />
              );
            })}
          </div>

        </section>

        {/* ABOUT WORLDVERSE */}
        <section
          id="about"
          className="border-y border-white/10 bg-[#14212B]"
        >

          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
                About WORLDVERSE
              </p>

              <h2 className="mb-6 font-serif text-3xl md:text-4xl">
                More than a country directory.
              </h2>

              <p className="text-sm leading-8 text-[#A6B4BD]">
                WORLDVERSE is an educational country exploration
                platform designed to make geographical and national
                information easier to discover. Explore countries
                through their locations, populations, languages,
                cultures and connections with other parts of the world.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#172633] p-8">

              <BookOpen
                size={30}
                className="mb-5 text-[#D6A85F]"
              />

              <h3 className="mb-4 font-serif text-2xl">
                Learn as you explore
              </h3>

              <p className="text-sm leading-7 text-[#A6B4BD]">
                Every continent provides an educational introduction,
                while individual country profiles present available
                national information and geographical details.
              </p>

            </div>

          </div>
        </section>

        {/* COUNTRY DIRECTORY */}
        <section
          id="countries"
          className="mx-auto max-w-7xl px-6 py-20"
        >

          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
              Country directory
            </p>

            <h2 className="font-serif text-3xl md:text-5xl">
              Discover countries
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A6B4BD]">
              Search for a country by name or capital, or narrow
              the directory by continent.
            </p>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="mb-10 rounded-2xl border border-white/10 bg-[#172633] p-5 md:p-7">

            <div className="grid gap-5 md:grid-cols-[1fr_260px]">

              <div>
                <label
                  htmlFor="country-search"
                  className="mb-3 block text-sm font-medium text-[#F2EDE3]"
                >
                  Search countries or capitals
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101820] px-4 py-3 focus-within:border-[#D6A85F]/60">

                  <Search
                    size={19}
                    className="shrink-0 text-[#D6A85F]"
                  />

                  <input
                    id="country-search"
                    type="search"
                    value={searchTerm}
                    onChange={(event) =>
                      setSearchTerm(event.target.value)
                    }
                    placeholder="For example, Nigeria or Abuja..."
                    className="w-full bg-transparent text-sm text-[#F2EDE3] outline-none placeholder:text-[#A6B4BD]/60"
                  />

                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      aria-label="Clear search"
                      className="text-[#A6B4BD] transition hover:text-[#D6A85F]"
                    >
                      <X size={18} />
                    </button>
                  )}

                </div>
              </div>

              <div>
                <label
                  htmlFor="region-filter"
                  className="mb-3 flex items-center gap-2 text-sm font-medium text-[#F2EDE3]"
                >
                  <SlidersHorizontal
                    size={17}
                    className="text-[#D6A85F]"
                  />
                  Filter by continent
                </label>

                <select
                  id="region-filter"
                  value={selectedRegion}
                  onChange={(event) =>
                    setSelectedRegion(event.target.value)
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#101820] px-4 py-3 text-sm text-[#F2EDE3] outline-none focus:border-[#D6A85F]/60"
                >
                  <option value="All">All continents</option>

                  {continents.map((continent) => (
                    <option
                      key={continent.id}
                      value={continent.apiRegion}
                    >
                      {continent.name}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

              <p className="text-sm text-[#A6B4BD]">
                {loading
                  ? "Loading country records..."
                  : `${filteredCountries.length.toLocaleString()} countries found`}
              </p>

              {filtersActive && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D6A85F] transition hover:text-[#E6BE80]"
                >
                  <X size={16} />
                  Clear filters
                </button>
              )}

            </div>

          </div>

          {/* COUNTRY RESULTS */}
          {loading && (
            <LoadingState message="Loading the country directory..." />
          )}

          {!loading && error && (
            <ErrorState
              message={error}
              onRetry={() => setRetryCount((count) => count + 1)}
            />
          )}

          {!loading && !error && filteredCountries.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-[#172633] px-6 py-16 text-center">

              <Globe2
                size={42}
                className="mx-auto mb-5 text-[#D6A85F]"
              />

              <h3 className="mb-3 font-serif text-2xl">
                No countries found
              </h3>

              <p className="mb-7 text-sm text-[#A6B4BD]">
                Try another country name, capital or continent.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="rounded-full bg-[#D6A85F] px-6 py-3 text-sm font-bold text-[#101820] transition hover:bg-[#E6BE80]"
              >
                Clear filters
              </button>

            </div>
          )}

          {!loading && !error && filteredCountries.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCountries.map((country) => (
                <CountryCard
                  key={country.alpha3Code}
                  country={country}
                />
              ))}
            </div>
          )}

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default ExplorePage;

