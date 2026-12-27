import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Compass,
  BookOpen,
  Map,
  Languages,
  GraduationCap
} from "lucide-react";

import { continents } from "../data/continents.js";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ContinentCard from "../components/ContinentCard.jsx";

const discoveryFeatures = [
  {
    icon: Globe2,
    title: "Countries and Geography",
    description:
      "Discover countries, capitals, populations, geographical regions and the physical features that shape our world."
  },
  {
    icon: Languages,
    title: "People and Cultures",
    description:
      "Explore languages, cultural traditions, historical heritage and the diversity of communities around the world."
  },
  {
    icon: GraduationCap,
    title: "Education and Development",
    description:
      "Learn about education, scientific research, healthcare, technology and the development priorities of different regions."
  },
  {
    icon: Map,
    title: "Continental Discovery",
    description:
      "Explore Africa, Asia, Europe, the Americas and Oceania through dedicated educational continent guides."
  }
];

function HomePage() {
  return (
    <div className="min-h-screen bg-[#101820] text-[#F2EDE3]">

      <Navbar />

      <main>

        {/* HERO SECTION */}
        <section className="relative flex min-h-[650px] items-center overflow-hidden md:min-h-[760px]">

          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85"
            alt="Dramatic mountain landscape representing world exploration"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#101820] via-[#101820]/85 to-[#101820]/30" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-transparent to-[#101820]/30" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32">

            <div className="max-w-3xl">

              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#D6A85F]/40 bg-[#101820]/50 px-5 py-3 backdrop-blur-sm">

                <Globe2
                  size={18}
                  className="text-[#D6A85F]"
                />

                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F2EDE3]">
                  Discover the world differently
                </span>

              </div>

              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#D6A85F]">
                Welcome to WORLDVERSE
              </p>

              <h1 className="mb-7 font-serif text-5xl font-bold leading-tight md:text-7xl lg:text-8xl">
                Explore Beyond
                <span className="block text-[#D6A85F]">
                  Borders.
                </span>
              </h1>

              <p className="mb-10 max-w-2xl text-base leading-8 text-[#F2EDE3]/80 md:text-lg">
                Discover the countries, people, cultures and stories
                that shape our world. Begin a journey of geographical
                exploration and global learning.
              </p>

              <div className="flex flex-wrap gap-4">

                <Link
                  to="/explore"
                  className="inline-flex items-center gap-3 rounded-full bg-[#D6A85F] px-8 py-4 text-sm font-bold text-[#101820] transition hover:-translate-y-1 hover:bg-[#E6BE80]"
                >
                  Start Exploring
                  <ArrowRight size={19} />
                </Link>

                <a
                  href="#about"
                  className="inline-flex items-center gap-3 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-[#F2EDE3] transition hover:border-[#D6A85F] hover:text-[#D6A85F]"
                >
                  Discover WORLDVERSE
                  <ArrowUpRight size={18} />
                </a>

              </div>

            </div>

          </div>

          <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#F2EDE3]/60 md:flex">
            <span className="h-px w-12 bg-[#D6A85F]" />
            A world of discovery
          </div>

        </section>

        {/* INTRODUCTION */}
        <section
          id="about"
          className="mx-auto max-w-7xl px-6 py-24"
        >

          <div className="grid gap-12 md:grid-cols-2 md:items-center">

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A85F]">
                Our world, your discovery
              </p>

              <h2 className="mb-7 font-serif text-3xl font-bold leading-tight md:text-5xl">
                A deeper understanding of the world starts with exploration.
              </h2>

              <p className="mb-6 text-sm leading-8 text-[#A6B4BD]">
                WORLDVERSE is an educational country exploration
                platform that brings geographical and national
                information together in one place.
              </p>

              <p className="text-sm leading-8 text-[#A6B4BD]">
                From the landscapes of Africa to the islands of
                Oceania, explore different regions and learn about
                their countries, people, languages, history and
                development.
              </p>

              <Link
                to="/explore"
                className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#D6A85F] transition hover:text-[#E6BE80]"
              >
                Explore the platform
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="relative">

              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1100&q=85"
                alt="Travel exploration across a mountainous landscape"
                className="h-[400px] w-full rounded-2xl object-cover md:h-[480px]"
                loading="lazy"
              />

              <div className="absolute -bottom-6 -left-4 max-w-[260px] rounded-xl border border-white/10 bg-[#172633] p-6 shadow-2xl md:-left-8">

                <Globe2
                  size={27}
                  className="mb-4 text-[#D6A85F]"
                />

                <p className="font-serif text-xl font-semibold">
                  One world.
                  <span className="block text-[#D6A85F]">
                    Endless discoveries.
                  </span>
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* CONTINENT SECTION */}
        <section className="border-y border-white/10 bg-[#14212B]">

          <div className="mx-auto max-w-7xl px-6 py-24">

            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A85F]">
                  Explore the continents
                </p>

                <h2 className="font-serif text-3xl font-bold md:text-5xl">
                  Five regions. One world.
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A6B4BD]">
                  Discover the world's continents and explore their
                  geographical features, histories, cultures and countries.
                </p>
              </div>

              <Link
                to="/explore"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#D6A85F] transition hover:text-[#E6BE80]"
              >
                View all continents
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {continents.map((continent) => (
                <ContinentCard
                  key={continent.id}
                  continent={continent}
                />
              ))}

            </div>

          </div>

        </section>

        {/* DISCOVERY FEATURES */}
        <section className="mx-auto max-w-7xl px-6 py-24">

          <div className="mb-14 text-center">

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A85F]">
              Knowledge and discovery
            </p>

            <h2 className="font-serif text-3xl font-bold md:text-5xl">
              What can you discover?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#A6B4BD]">
              WORLDVERSE brings together different areas of geographical
              and educational discovery to help visitors understand
              the world beyond national borders.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {discoveryFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-[#172633] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#D6A85F]/50"
                >

                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6A85F]/30 bg-[#D6A85F]/10">
                    <Icon
                      size={23}
                      className="text-[#D6A85F]"
                    />
                  </div>

                  <h3 className="mb-4 font-serif text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#A6B4BD]">
                    {feature.description}
                  </p>

                </article>
              );
            })}

          </div>

        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="border-t border-white/10 bg-[#14212B]">

          <div className="mx-auto max-w-5xl px-6 py-24 text-center">

            <Compass
              size={40}
              className="mx-auto mb-7 text-[#D6A85F]"
            />

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A85F]">
              Your journey starts here
            </p>

            <h2 className="mb-7 font-serif text-4xl font-bold md:text-6xl">
              The world is waiting
              <span className="block text-[#D6A85F]">
                to be discovered.
              </span>
            </h2>

            <p className="mx-auto mb-10 max-w-2xl text-sm leading-8 text-[#A6B4BD]">
              Explore countries, discover continents and learn
              about the people and places that make our world unique.
            </p>

            <Link
              to="/explore"
              className="inline-flex items-center gap-3 rounded-full bg-[#D6A85F] px-9 py-4 text-sm font-bold text-[#101820] transition hover:-translate-y-1 hover:bg-[#E6BE80]"
            >
              Explore Beyond Borders
              <ArrowRight size={19} />
            </Link>

          </div>

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default HomePage;
