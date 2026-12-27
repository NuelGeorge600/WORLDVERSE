
import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Compass,
  ChevronRight
} from "lucide-react";

const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "Explore", path: "/explore" },
  { label: "About", path: "/#about" }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    if (path === "/explore") {
      return (
        location.pathname === "/explore" ||
        location.pathname.startsWith("/region/") ||
        location.pathname.startsWith("/country/")
      );
    }

    return false;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101820]/95 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6A85F]/40 bg-[#172633] text-[#D6A85F] transition-colors group-hover:bg-[#D6A85F] group-hover:text-[#101820]">
            <Compass size={25} />
          </div>

          <div>
            <span className="block font-serif text-xl font-bold tracking-wider text-[#F2EDE3]">
              WORLDVERSE
            </span>
            <span className="block text-[9px] uppercase tracking-[0.25em] text-[#D6A85F]">
              Explore Beyond Borders
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.path}
              className={() =>
                `text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? "text-[#D6A85F]"
                    : "text-[#F2EDE3]/70 hover:text-[#D6A85F]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/explore"
            className="flex items-center gap-2 rounded-full bg-[#D6A85F] px-5 py-3 text-sm font-semibold text-[#101820] transition-all hover:bg-[#E5BD7C]"
          >
            Start Exploring
            <ChevronRight size={17} />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-[#F2EDE3] transition-colors hover:border-[#D6A85F] hover:text-[#D6A85F] md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile navigation panel */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#101820] px-5 py-5 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigationLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.path}
                onClick={closeMenu}
                className={() =>
                  `rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? "bg-[#D6A85F]/10 text-[#D6A85F]"
                      : "text-[#F2EDE3]/80 hover:bg-white/5 hover:text-[#D6A85F]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <Link
              to="/explore"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#D6A85F] px-5 py-3 text-sm font-semibold text-[#101820]"
            >
              Start Exploring
              <ChevronRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
