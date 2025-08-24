import { useState, useEffect } from "react";
import MovieCard from "./MovieCard.jsx";
export default function MovieList({ search }) {
  const [movies, setMovies] = useState([]);
  const API_KEY = "e26e4e0131c0dbb1024f883a954411c6";

  useEffect(() => {
    const fetchMovies = async () => {
      let url = "";
      if (search) {
        url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${search}`;
      } else {
        url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results || []);
    };
    fetchMovies();
  }, [search]);

  return (
    <div className="flex flex-wrap gap-6 justify-center mt-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}