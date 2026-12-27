
import React, { useState } from 'react'
import { Routes, Route, Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Compass,
  Globe2,
  MapPin,
  Search,
  Sparkles,
  Earth,
  Menu
} from 'lucide-react'

const regions = [
  {
    name: 'Africa',
    description: 'Discover diverse cultures, landscapes and histories.',
    number: '54 Countries',
    symbol: '01',
    color: 'from-amber-700/40 to-orange-950/20'
  },
  {
    name: 'Europe',
    description: 'Explore historic cities and remarkable destinations.',
    number: '44 Countries',
    symbol: '02',
    color: 'from-blue-800/40 to-indigo-950/20'
  },
  {
    name: 'Asia',
    description: 'Experience ancient traditions and modern wonders.',
    number: '48 Countries',
    symbol: '03',
    color: 'from-emerald-800/40 to-teal-950/20'
  },
  {
    name: 'Americas',
    description: 'Journey through extraordinary places and people.',
    number: '35 Countries',
    symbol: '04',
    color: 'from-rose-800/40 to-purple-950/20'
  }
]

function Navbar() {
  const currentPath = window.location.pathname

  const sectionLink = (section) =>
    currentPath === '/'
      ? `#${section}`
      : `/#${section}`

  return (
    <header className="relative z-20 border-b border-white/10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-10">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6A85F]/50 text-[#D6A85F]">
            <Globe2 size={22} />
          </div>

          <span className="text-lg font-bold tracking-[0.14em] text-[#F2EDE3] sm:text-xl sm:tracking-[0.18em]">
            WORLD<span className="text-[#D6A85F]">VERSE</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm text-[#A6B4BD] md:flex">
          <Link to="/" className="transition hover:text-[#D6A85F]">
            Home
          </Link>

          <Link to="/explore" className="transition hover:text-[#D6A85F]">
            Explore
          </Link>

          <a
            href={sectionLink('regions')}
            className="transition hover:text-[#D6A85F]"
          >
            Regions
          </a>

          <a
            href={sectionLink('about')}
            className="transition hover:text-[#D6A85F]"
          >
            About
          </a>
        </div>

        <Link
          to="/explore"
          className="hidden items-center gap-2 rounded-full bg-[#D6A85F] px-5 py-3 text-sm font-semibold text-[#101820] transition hover:bg-[#e8bd7a] sm:flex"
        >
          Start Exploring <ArrowRight size={16} />
        </Link>

        <Link
          to="/explore"
          aria-label="Open Explore Countries"
          className="text-[#D6A85F] md:hidden"
        >
          <Menu size={25} />
        </Link>
      </nav>
    </header>
  )
}

function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#101820] text-[#F2EDE3]">
      <Navbar />

      <main>
        <section className="relative px-6 pb-24 pt-24 md:pb-32 md:pt-32 lg:px-10">
          <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full border border-[#D6A85F]/10 md:h-[650px] md:w-[650px]">
            <div className="absolute inset-12 rounded-full border border-[#D6A85F]/10">
              <div className="absolute inset-12 rounded-full border border-[#D6A85F]/10" />
            </div>
          </div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#D6A85F]/30 bg-[#D6A85F]/5 px-4 py-2 text-xs tracking-widest text-[#D6A85F]">
                <Sparkles size={14} />
                YOUR WINDOW TO THE WORLD
              </div>

              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
                The world is
                <span className="block font-serif italic text-[#D6A85F]">
                  yours to
                </span>
                discover.
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-[#A6B4BD] md:text-lg">
                Journey across borders, explore extraordinary countries,
                and discover the people, places and cultures that make
                our world unique.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-3 rounded-full bg-[#D6A85F] px-7 py-4 font-semibold text-[#101820] transition hover:-translate-y-1 hover:bg-[#e8bd7a]"
                >
                  Explore Countries <ArrowRight size={18} />
                </Link>

                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm text-[#F2EDE3] transition hover:border-[#D6A85F] hover:text-[#D6A85F]"
                >
                  Discover WORLDVERSE
                </a>
              </div>

              <div className="mt-16 flex flex-wrap gap-10 border-t border-white/10 pt-8">
                <div>
                  <p className="text-3xl font-semibold text-[#D6A85F]">195</p>
                  <p className="mt-1 text-xs tracking-wider text-[#A6B4BD]">COUNTRIES</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-[#D6A85F]">7</p>
                  <p className="mt-1 text-xs tracking-wider text-[#A6B4BD]">CONTINENTS</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-[#D6A85F]">∞</p>
                  <p className="mt-1 text-xs tracking-wider text-[#A6B4BD]">DISCOVERIES</p>
                </div>
              </div>
            </div>

            <div className="relative mx-auto flex aspect-square w-full max-w-lg items-center justify-center">
              <div className="absolute inset-5 rounded-full border border-[#D6A85F]/20" />
              <div className="absolute inset-12 rounded-full border border-dashed border-[#D6A85F]/20" />
              <div className="absolute inset-20 rounded-full bg-gradient-to-br from-[#345B55]/50 via-[#172633] to-[#101820] shadow-2xl shadow-black/50" />

              <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-[#D6A85F]/30 bg-[#172633] shadow-[0_0_90px_rgba(214,168,95,0.12)] md:h-64 md:w-64">
                <Earth size={130} strokeWidth={0.7} className="text-[#D6A85F]" />
              </div>

              <div className="absolute right-0 top-16 rounded-xl border border-white/10 bg-[#172633]/90 p-4 shadow-xl">
                <MapPin size={19} className="mb-2 text-[#D6A85F]" />
                <p className="text-sm font-medium">Explore places</p>
                <p className="text-xs text-[#A6B4BD]">Beyond borders</p>
              </div>

              <div className="absolute bottom-12 left-0 rounded-xl border border-white/10 bg-[#172633]/90 p-4 shadow-xl">
                <Compass size={20} className="mb-2 text-[#D6A85F]" />
                <p className="text-sm font-medium">Discover cultures</p>
                <p className="text-xs text-[#A6B4BD]">One world, many stories</p>
              </div>

              <div className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-[#D6A85F] shadow-[0_0_20px_#D6A85F]" />
            </div>
          </div>
        </section>

        <section id="regions" className="border-y border-white/10 bg-[#172633]/60 px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#D6A85F]">
                  EXPLORE THE WORLD
                </p>
                <h2 className="text-3xl font-semibold md:text-5xl">
                  Discover by region.
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-[#A6B4BD]">
                  Every region has a story. Find the places that inspire your curiosity.
                </p>
              </div>

              <Link to="/explore" className="flex items-center gap-2 text-sm text-[#D6A85F] hover:text-[#F2EDE3]">
                View all countries <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {regions.map((region) => (
                <Link
                  to="/explore"
                  key={region.name}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${region.color} p-7 transition duration-300 hover:-translate-y-2 hover:border-[#D6A85F]/50`}
                >
                  <span className="text-xs tracking-widest text-[#D6A85F]">
                    {region.symbol} / REGION
                  </span>
                  <h3 className="mt-12 text-2xl font-semibold">{region.name}</h3>
                  <p className="mt-3 min-h-14 text-sm leading-6 text-[#A6B4BD]">
                    {region.description}
                  </p>
                  <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-xs text-[#A6B4BD]">{region.number}</span>
                    <ArrowRight size={18} className="text-[#D6A85F] transition group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="px-6 py-24 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#D6A85F]">
                MORE THAN A DESTINATION
              </p>
              <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
                A world of knowledge.
                <span className="block font-serif italic text-[#D6A85F]">
                  One journey at a time.
                </span>
              </h2>
            </div>

            <div>
              <p className="leading-8 text-[#A6B4BD]">
                WORLDVERSE is your gateway to discovering countries around
                the globe. Explore country profiles, learn about different
                regions, and uncover the details that connect us across
                borders.
              </p>
              <Link
                to="/explore"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#D6A85F] pb-2 text-sm font-semibold text-[#D6A85F] hover:text-[#F2EDE3]"
              >
                Begin your journey <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-bold tracking-widest">
            WORLD<span className="text-[#D6A85F]">VERSE</span>
          </p>
          <p className="text-xs text-[#A6B4BD]">
            Explore Beyond Borders. © 2026 WORLDVERSE.
          </p>
        </div>
      </footer>
    </div>
  )
}


function Explore() {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('All regions')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  React.useEffect(() => {
    const controller = new AbortController()

    async function fetchCountries() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
        'https://countries.dev/countries?fields=name,alpha3Code,capital,region,population,flag',
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error('Unable to load countries. Please try again.')
        }

        const data = await response.json()

        setCountries(
          data.sort((a, b) =>
            a.name.localeCompare(b.name)
          )
        )
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchCountries()

    return () => controller.abort()
  }, [])

  
  const normalizeText = (value) =>
    String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()

  const regions = [
    'All regions',
    ...Array.from(
      new Set(
        countries
          .map((country) => country.region)
          .filter(Boolean)
      )
    ).sort(),
    'Unspecified'
  ]

  const filteredCountries = countries.filter((country) => {
    const matchesSearch = normalizeText(country.name)
      .includes(normalizeText(search))

    const matchesRegion =
      selectedRegion === 'All regions' ||
      (selectedRegion === 'Unspecified'
        ? !country.region
        : country.region === selectedRegion)

    return matchesSearch && matchesRegion
  })
  

  return (
    <div className="min-h-screen bg-[#101820] text-[#F2EDE3]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-10">
        <div className="mb-12">
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#D6A85F]">
            DISCOVER THE WORLD
          </p>

          <h1 className="text-4xl font-semibold md:text-6xl">
            Explore <span className="font-serif italic text-[#D6A85F]">Countries.</span>
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-[#A6B4BD]">
            Discover countries, explore their regions and learn more
            about the places that make our world extraordinary.
          </p>
        </div>

        <div className="mb-10 grid gap-4 md:grid-cols-[1fr_230px]">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#172633] px-5 py-4">
            <Search size={20} className="shrink-0 text-[#D6A85F]" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search countries by name..."
              className="w-full bg-transparent text-sm text-[#F2EDE3] outline-none placeholder:text-[#A6B4BD]/60"
            />
          </div>

          <select
            value={selectedRegion}
            onChange={(event) => setSelectedRegion(event.target.value)}
            className="rounded-xl border border-white/10 bg-[#172633] px-5 py-4 text-sm text-[#F2EDE3] outline-none focus:border-[#D6A85F]"
          >
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <h2 className="text-lg font-medium">
            {loading
              ? 'Loading countries...'
              : `${filteredCountries.length} Countries Found`}
          </h2>

          <p className="text-xs tracking-wider text-[#A6B4BD]">
            EXPLORE WITHOUT BORDERS
          </p>
        </div>

        {loading && (
          <div className="py-20 text-center">
            <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-[#D6A85F]/20 border-t-[#D6A85F]" />
            <p className="text-[#A6B4BD]">Discovering countries...</p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-400/30 bg-red-400/5 p-8 text-center">
            <p className="text-red-300">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-full bg-[#D6A85F] px-6 py-3 text-sm font-semibold text-[#101820]"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredCountries.length === 0 && (
          <div className="py-20 text-center">
            <h3 className="text-2xl font-semibold">No countries found</h3>
            <p className="mt-3 text-[#A6B4BD]">
              Try another country name or select a different region.
            </p>
          </div>
        )}

        {!loading && !error && filteredCountries.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCountries.map((country) => (
              <Link
                key={country.alpha3Code}
                to={`/country/${country.alpha3Code}`}
        
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#172633] transition duration-300 hover:-translate-y-1 hover:border-[#D6A85F]/50"
              >
                <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#101820]">
                <span
                className="text-7xl"
                role="img"
                aria-label={`Flag of ${country.name}`}
                >
                {country.flag || '🌐'}
                </span>
                </div>
                
                <div className="p-5">
                  <p className="mb-2 text-xs tracking-widest text-[#D6A85F]">
                    {country.region || 'Region unavailable'}
                  </p>

                  <h3 className="text-xl font-semibold">
                    {country.name}
                  </h3>

                  <p className="mt-3 text-sm text-[#A6B4BD]">
                    Capital: {country.capital || 'Not available'}
                  </p>

                  <p className="mt-2 text-sm text-[#A6B4BD]">
                    Population: {Number(country.population || 0).toLocaleString()}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-[#D6A85F]">
                      View country
                    </span>
                    <ArrowRight
                      size={17}
                      className="text-[#D6A85F] transition group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <p className="text-sm font-bold tracking-widest">
          WORLD<span className="text-[#D6A85F]">VERSE</span>
        </p>
        <p className="mt-2 text-xs text-[#A6B4BD]">
          Explore Beyond Borders.
        </p>
      </footer>
    </div>
  )
}


function CountryDetails() {
  const { code } = useParams()
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  React.useEffect(() => {
    const controller = new AbortController()

    async function fetchCountry() {
      try {
        setLoading(true)
        setError('')
        setCountry(null)

        const response = await fetch(
          `https://countries.dev/alpha/${encodeURIComponent(code)}`,
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'This country could not be found.'
              : 'Unable to load country details. Please try again.'
          )
        }

        const data = await response.json()

        if (!data || !data.name) {
          throw new Error('Country information is unavailable.')
        }

        setCountry(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'A network error occurred.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchCountry()

    return () => controller.abort()
  }, [code])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#101820] px-6 py-20 text-center text-[#F2EDE3]">
        <Navbar />
        <p className="mt-20 text-[#A6B4BD]">
          Loading country details...
        </p>
      </div>
    )
  }

  if (error || !country) {
    return (
      <div className="min-h-screen bg-[#101820] px-6 py-20 text-center text-[#F2EDE3]">
        <Navbar />
        <h1 className="mt-20 text-3xl font-semibold">
          Country not found
        </h1>
        <p className="mt-4 text-[#A6B4BD]">
          {error || 'Country information is unavailable.'}
        </p>
        <Link
          to="/explore"
          className="mt-8 inline-block text-[#D6A85F]"
        >
          ← Back to Explore
        </Link>
      </div>
    )
  }

  const languages = Array.isArray(country.languages)
    ? country.languages
        .map((language) =>
          typeof language === 'string' ? language : language.name
        )
        .filter(Boolean)
    : []

  const currencies = Array.isArray(country.currencies)
    ? country.currencies
        .map((currency) => {
          if (typeof currency === 'string') return currency

          return [
            currency.name,
            currency.code ? `(${currency.code})` : '',
            currency.symbol ? currency.symbol : ''
          ].filter(Boolean).join(' ')
        })
        .filter(Boolean)
    : []

  const details = [
    ['Country Name', country.name],
    ['Native Name', country.nativeName],
    ['Capital', country.capital],
    ['Region', country.region],
    ['Subregion', country.subregion],
    [
      'Population',
      typeof country.population === 'number'
        ? country.population.toLocaleString()
        : null
    ],
    ['Country Code', country.alpha3Code],
    ['Languages', languages.join(', ')],
    ['Currencies', currencies.join(', ')],
    [
      'Time Zones',
      Array.isArray(country.timezones)
        ? country.timezones.join(', ')
        : null
    ],
    [
      'Area',
      typeof country.area === 'number'
        ? `${country.area.toLocaleString()} km²`
        : null
    ],
    [
      'Calling Code',
      Array.isArray(country.callingCodes)
        ? country.callingCodes.map((number) => `+${number}`).join(', ')
        : null
    ],
    [
      'Neighbouring Countries',
      Array.isArray(country.borders) && country.borders.length
        ? country.borders.join(', ')
        : 'No land borders'
    ],
    [
      'Internet Domain',
      Array.isArray(country.topLevelDomain)
        ? country.topLevelDomain.join(', ')
        : null
    ],
    [
      'Population Density',
      typeof country.populationDensity === 'number'
        ? `${country.populationDensity.toLocaleString()} people/km²`
        : null
    ]
  ]

  return (
    <div className="min-h-screen bg-[#101820] text-[#F2EDE3]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-10">
        <Link
          to="/explore"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#D6A85F] transition hover:text-[#F2EDE3]"
        >
          ← Back to Explore
        </Link>

        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          <div className="flex min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#172633] p-8 sm:min-h-80">
            {country.flags?.svg ? (
              <img
                src={country.flags.svg}
                alt={`Flag of ${country.name}`}
                className="max-h-64 max-w-full object-contain shadow-lg"
              />
            ) : (
              <span
                className="text-8xl sm:text-9xl"
                role="img"
                aria-label={`Flag of ${country.name}`}
              >
                {country.flag || '🌐'}
              </span>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#D6A85F]">
              COUNTRY PROFILE
            </p>

            <h1 className="break-words text-4xl font-semibold sm:text-5xl md:text-6xl">
              {country.name}
            </h1>

            <p className="mt-5 leading-8 text-[#A6B4BD]">
              Explore the identity, geography and essential information
              about {country.name}.
            </p>
          </div>
        </div>

        <section className="mt-12 sm:mt-16">
          <h2 className="mb-6 text-2xl font-semibold">
            Country Information
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="min-w-0 rounded-xl border border-white/10 bg-[#172633] p-5 sm:p-6"
              >
                <p className="mb-3 text-xs tracking-widest text-[#D6A85F]">
                  {label.toUpperCase()}
                </p>

                <p className="break-words text-base font-medium sm:text-lg">
                  {value || 'Not available'}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <p className="text-sm font-bold tracking-widest">
          WORLD<span className="text-[#D6A85F]">VERSE</span>
        </p>
        <p className="mt-2 text-xs text-[#A6B4BD]">
          Explore Beyond Borders.
        </p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/country/:code" element={<CountryDetails />} />
    </Routes>
  )
}

export default App
