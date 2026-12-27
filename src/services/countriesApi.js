
import { continents } from "../data/continents.js";

const API_BASE_URL = "https://countries.dev";

const CONTINENT_REGION_MAP = {
  Africa: "Africa",
  Asia: "Asia",
  Europe: "Europe",
  Americas: "Americas",
  Oceania: "Oceania"
};

/**
 * Normalize text for reliable searching.
 */
export const normalizeText = (value) => {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
};

/**
 * Handle API requests and standard HTTP errors.
 */
const request = async (url, options = {}) => {
  let response;

  try {
    response = await fetch(url, options);
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    throw new Error(
      "Unable to connect to the country data service. Check your internet connection and try again."
    );
  }

  if (response.status === 404) {
    throw new Error("The requested country information was not found.");
  }

  if (response.status === 429) {
    throw new Error(
      "The country data service is temporarily receiving too many requests. Please try again later."
    );
  }

  if (!response.ok) {
    throw new Error(
      `Country data request failed with status ${response.status}.`
    );
  }

  try {
    return await response.json();
  } catch {
    throw new Error("The country data service returned invalid data.");
  }
};

/**
 * Check whether an API response is a valid country record.
 */
const isValidCountry = (country) => {
  return Boolean(
    country &&
    typeof country.name === "string" &&
    country.name.trim() &&
    typeof country.alpha3Code === "string" &&
    country.alpha3Code.trim()
  );
};

/**
 * Check whether a country is an independent country
 * according to the API's independent field.
 */
export const isIndependentCountry = (country) => {
  return country?.independent === true;
};

/**
 * Map the API's geographical region to a WORLDVERSE continent.
 */
export const getContinentForCountry = (country) => {
  const region = country?.region;

  if (!region || !CONTINENT_REGION_MAP[region]) {
    return null;
  }

  return continents.find(
    (continent) => continent.apiRegion === region
  ) || null;
};

/**
 * Get all country records from the API.
 */
export const fetchAllCountries = async (options = {}) => {
  const url = `${API_BASE_URL}/countries`;

  const data = await request(url, options);

  if (!Array.isArray(data)) {
    throw new Error("The country service returned an unexpected response.");
  }

  return data.filter(isValidCountry);
};

/**
 * Get independent countries belonging to WORLDVERSE's
 * five geographical groups.
 *
 * Polar records and records without a recognized region
 * are not included.
 */
export const fetchIndependentCountries = async (options = {}) => {
  const countries = await request(
    `${API_BASE_URL}/independent/true`,
    options
  );

  if (!Array.isArray(countries)) {
    throw new Error("The country service returned an unexpected response.");
  }

  return countries
    .filter(isValidCountry)
    .filter((country) => getContinentForCountry(country) !== null);
};

/**
 * Get countries belonging to one continent.
 */
export const fetchCountriesByContinent = async (
  continentName,
  options = {}
) => {
  const continent = continents.find(
    (item) =>
      normalizeText(item.name) === normalizeText(continentName)
  );

  if (!continent) {
    throw new Error("The selected continent is not recognized.");
  }

  const countries = await fetchIndependentCountries(options);

  return countries
    .filter(
      (country) => country.region === continent.apiRegion
    )
    .sort((a, b) => a.name.localeCompare(b.name));
};

/**
 * Search countries using either their name or capital city.
 */
export const searchCountries = (countries, searchTerm) => {
  const query = normalizeText(searchTerm);

  if (!query) {
    return countries;
  }

  return countries.filter((country) => {
    const countryName = normalizeText(country.name);

    const capital = Array.isArray(country.capital)
      ? country.capital.join(" ")
      : country.capital;

    const capitalName = normalizeText(capital);

    return (
      countryName.includes(query) ||
      capitalName.includes(query)
    );
  });
};

/**
 * Get a country by its ISO alpha-2 or alpha-3 code.
 */
export const fetchCountryByCode = async (code, options = {}) => {
  if (!code || typeof code !== "string") {
    throw new Error("A valid country code is required.");
  }

  const normalizedCode = code.trim().toUpperCase();

  const country = await request(
    `${API_BASE_URL}/alpha/${encodeURIComponent(normalizedCode)}`,
    options
  );

  if (!isValidCountry(country)) {
    throw new Error("The country information is incomplete.");
  }

  return country;
};

/**
 * Resolve neighbouring countries using their ISO alpha-3 codes.
 *
 * This function uses the already-fetched country dataset
 * where possible, avoiding unnecessary API requests.
 */
export const getNeighbouringCountries = (
  country,
  allCountries
) => {
  if (
    !Array.isArray(country?.borders) ||
    !Array.isArray(allCountries)
  ) {
    return [];
  }

  return country.borders
    .map((borderCode) =>
      allCountries.find(
        (item) =>
          item.alpha3Code?.toUpperCase() ===
          String(borderCode).toUpperCase()
      )
    )
    .filter(Boolean)
    .sort((a, b) => a.name.localeCompare(b.name));
};

/**
 * Calculate actual country counts from the API dataset.
 */
export const getContinentCounts = (countries) => {
  return continents.map((continent) => {
    const count = countries.filter(
      (country) => country.region === continent.apiRegion
    ).length;

    return {
      id: continent.id,
      name: continent.name,
      count,
      expectedCount: continent.countryCount,
      matchesExpected: count === continent.countryCount
    };
  });
};
    return {
      id: continent.id,
      name: continent.name,
      count: matchingCountries.length,
      expectedCount: continent.countryCount,
      matchesExpected:
        matchingCountries.length === continent.countryCount
    };
  });
};

/**
 * Get the number of independent countries in the dataset.
 */
export const getTotalIndependentCountries = (countries) => {
  return countries.filter(
    (country) => getContinentForCountry(country) !== null
  ).length;
};
