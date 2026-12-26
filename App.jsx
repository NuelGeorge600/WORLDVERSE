import { Routes, Route } from 'react-router-dom'

function Home() {
  return (
<main>
<h1>WORLDVERSE</h1>
<p>Explore Beyond Borders.</p>
</main>
  )
}

function Explore() {
  return (
<main>
<h1>Explore Countries</h1>
<p>Discover countries around the world.</p>
</main>
  )
}

function CountryDetails() {
  return (
<main>
<h1>Country Details</h1>
<p>Discover the identity of each country.</p>
</main>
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

