
import React from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  ArrowUpRight,
  Globe2
} from "lucide-react";
import { continents } from "../data/continents.js";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#101820]">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand section */}
          <div className="lg:col-span-2">
            <Link to="/" className="mb-5 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6A85F]/40 bg-[#172633] text-[#D6A85F]">
                <Compass size={27} />
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold tracking-wider text-[#F2EDE3]">
                  WORLDVERSE
                </h2>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#D6A85F]">
                  Explore Beyond Borders
                </p>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-7 text-[#A6B4BD]">
              Discover the world's countries, cultures, people,
              histories and landscapes through an interactive
              geographical and educational experience.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-[#D6A85F]">
              <Globe2 size={17} />
              <span>One world. Countless stories.</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-[#D6A85F]">
              Discover
            </h3>

            <ul className="space-y-3 text-sm text-[#A6B4BD]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#F2EDE3]">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/explore" className="transition-colors hover:text-[#F2EDE3]">
                  Explore
                </Link>
              </li>

              <li>
                <Link to="/explore#continents" className="transition-colors hover:text-[#F2EDE3]">
                  Continents
                </Link>
              </li>

              <li>
                <Link to="/explore#about" className="transition-colors hover:text-[#F2EDE3]">
                  About WORLDVERSE
                </Link>
              </li>
            </ul>
          </div>

          {/* Continents */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-[#D6A85F]">
              Continents
            </h3>

            <ul className="space-y-3 text-sm text-[#A6B4BD]">
              {continents.map((continent) => (
                <li key={continent.id}>
                  <Link
                    to={`/region/${encodeURIComponent(continent.name)}`}
                    className="transition-colors hover:text-[#D6A85F]"
                  >
                    {continent.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom section */}
        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 md:flex-row md:items-center">

          <p className="text-xs text-[#A6B4BD]">
            © {currentYear} WORLDVERSE. All rights reserved.
          </p>

          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D6A85F] transition-colors hover:text-[#F2EDE3]"
          >
            Discover the world
            <ArrowUpRight size={16} />
          </Link>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
