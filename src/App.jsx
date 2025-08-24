import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import SearchBar from "./components/SearchBar.jsx";
import MovieList from "./components/MovieList.jsx";
import Trending from "./components/TrendngMovies.jsx";
import Footer from "./components/Footer.jsx";
//testing for git
export default function App() {
  const [search, setSearch] = useState("");
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-black via-red-950/70 to-[#1a0a0a] relative">
      <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-30 bg-[radial-gradient(circle_at_15%_20%,rgba(244,114,182,0.25),transparent_60%),radial-gradient(circle_at_85%_35%,rgba(248,113,113,0.2),transparent_55%),radial-gradient(circle_at_50%_85%,rgba(239,68,68,0.18),transparent_60%)]" />
      <div className="relative flex-1 flex flex-col">
      <Navbar />
      <Hero />
      <SearchBar setSearch={setSearch} />
      <MovieList search={search} />
      <Trending search={search} />
      <Footer />
      </div>
    </div>
  );
}
