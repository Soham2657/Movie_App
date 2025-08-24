import { useEffect, useState } from "react";
import { databases, DATABASE_ID, MOVIES_COLLECTION_ID } from "./appwriteConfig.js";
import { Query } from "appwrite";
import MovieCard from "./MovieCard.jsx";

export default function Trending({search}) {
  const [trending, setTrending] = useState([]);
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        // Fetch top 5 movies sorted by searches (descending)
        const res = await databases.listDocuments(
          DATABASE_ID,
          MOVIES_COLLECTION_ID,
          [Query.orderDesc("searches"), Query.limit(5)]
        );
        console.log("Trending response:", res);
        setTrending(res.documents);
      } catch (err) {
        console.error("Error fetching trending:", JSON.stringify(err, null, 2));
      }
    };

    fetchTrending();
  }, [search]);
    return (
  <section className="relative mt-12 py-10 px-6 text-white rounded-xl shadow-xl border border-red-900/40">
      {/* Layered gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-black to-red-900" />
      <div className="absolute inset-0 opacity-40 pointer-events-none [background:radial-gradient(circle_at_25%_30%,rgba(255,80,80,0.35),transparent_65%)]" />
      <div className="absolute inset-0 opacity-20 pointer-events-none [background:radial-gradient(circle_at_75%_70%,rgba(200,0,40,0.35),transparent_60%)]" />

      <div className="relative z-10">
  <h2 className="text-3xl md:text-4xl font-extrabold mb-3 leading-tight bg-gradient-to-r from-red-400 via-rose-200 to-red-500 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(255,0,0,0.35)] animate-pulse">
          🔥 Trending Movies
        </h2>
        <p className="text-sm text-red-200/70 mb-6">Top searched titles (auto-updated)</p>
        <div className="flex flex-wrap gap-6 justify-center">
          {trending.length === 0 && (
            <div className="text-red-200/60 text-sm italic">No trending data yet. Search for movies to populate this list.</div>
          )}
          {trending.map((movie) => (
            <div key={movie.$id} className="transition-transform duration-200 hover:-translate-y-1">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}