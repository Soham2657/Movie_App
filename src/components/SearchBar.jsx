import { useState } from "react";
import { databases, DATABASE_ID, MOVIES_COLLECTION_ID } from "./appwriteConfig.js";
import { Query ,ID} from "appwrite";

//setSearch is the useState hook which is used in app.jsx which updates search
export default function SearchBar({ setSearch }) {
  const [input, setInput] = useState("");
  //function to handle search
const handleSearch=async(e)=>{
  e.preventDefault();
  setSearch(input);

  //find and match input in database with title and save search count
  try{
    //check if movie already exists
    const result = await databases.listDocuments(
      DATABASE_ID,
      MOVIES_COLLECTION_ID,
      [Query.equal("title", input)]
    );
    console.log("Search result documents:", result.documents);

    if (result.documents.length > 0) {
      // Movie exists → update searches count
      const movieDoc = result.documents[0];
      console.log("Updating existing doc:", movieDoc);
      await databases.updateDocument(
        DATABASE_ID,
        MOVIES_COLLECTION_ID,
        movieDoc.$id,
        { searches: movieDoc.searches + 1 }
      );
    } else {
      // Movie not exists → fetch from TMDB and create new doc
      console.log("Creating new doc:", input);
      // Fetch movie details from TMDB
      const API_KEY = "e26e4e0131c0dbb1024f883a954411c6";
      const tmdbRes = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(input)}`);
      const tmdbData = await tmdbRes.json();
      const movie = tmdbData.results && tmdbData.results.length > 0 ? tmdbData.results[0] : null;
      const fullImageUrl = movie && movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://example.com/default-image.jpg'; // fallback if no image
      await databases.createDocument(
        DATABASE_ID,
        MOVIES_COLLECTION_ID,
        ID.unique(), // Let Appwrite generate ID
        {
          title: input,
          image: fullImageUrl,
          tmdbID: String(movie.id),
          searches: 1,
        }
      );
    }
  } catch (err) {
    console.error("Error saving search:", err);
  }
};
  //e.target=input....e.target.value the value of input...onChange means sfter writing input i searchbar it will setInput the new value of input
    return (
    <form onSubmit={handleSearch} className="flex justify-center mt-6">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search movies..."
        className="w-72 sm:w-80 md:w-96 px-4 py-2 rounded-l-xl text-red-100 placeholder-red-300/60 bg-gradient-to-r from-red-950/70 via-red-900/60 to-black/70 focus:from-red-800 focus:to-black border border-red-700/40 focus:border-red-400 outline-none backdrop-blur-sm shadow-inner shadow-red-950/40 focus:ring-2 focus:ring-red-600/50 transition-all duration-300"
      />
      <button
        type="submit"
        className="px-5 md:px-6 py-2 rounded-r-xl font-semibold tracking-wide text-white bg-gradient-to-r from-red-700 via-red-600 to-red-500 hover:from-red-600 hover:via-red-500 hover:to-red-400 active:scale-95 border border-red-500/60 shadow-[0_0_10px_-2px_rgba(220,38,38,0.6)] hover:shadow-[0_0_16px_-2px_rgba(220,38,38,0.9)] transition-all duration-300"
      >
        Search
      </button>
    </form>
  );
}