import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import HomePage from "./pages/HomePage.jsx";
import ExplorePage from "./pages/ExplorePage.jsx";
import ContinentPage from "./pages/ContinentPage.jsx";
import CountryPage from "./pages/CountryPage.jsx";

function NotFoundPage() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="mb-4 font-serif text-5xl font-bold text-[#D6A85F]">
        404
      </h1>

      <h2 className="mb-3 text-2xl font-semibold text-[#F2EDE3]">
        Page not found
      </h2>

      <p className="max-w-md text-sm leading-7 text-[#A6B4BD]">
        The page you are looking for does not exist or may have moved.
      </p>

      <a
        href="/"
        className="mt-7 rounded-full bg-[#D6A85F] px-7 py-3 text-sm font-bold text-[#101820] transition hover:bg-[#E6BE80]"
      >
        Return Home
      </a>
    </main>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#101820]">
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/explore" element={<ExplorePage />} />

        <Route
          path="/region/:region"
          element={<ContinentPage />}
        />

        <Route
          path="/country/:code"
          element={<CountryPage />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
