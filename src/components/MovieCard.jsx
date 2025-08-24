import { useState } from "react";
function MovieCard({ movie }) {
    const [likes, setLikes] = useState(0);
    const onLike = () => {
        setLikes(likes + 1);
    };
    // Prefer TMDB poster_path; fallback to Appwrite stored image field; else null
    const imageUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : (movie.image || null);

    return (
        <div className="bg-gradient-to-br from-red-100 via-white to-red-200 p-4 rounded-xl shadow-lg text-center transition-transform duration-200 hover:scale-105 hover:shadow-2xl">
            {imageUrl ? (
                <img
                    src={imageUrl}
                    alt={movie.title}
                    className="w-full h-60 object-cover rounded-lg mb-3"
                    loading="lazy"
                />
            ) : (
                <div className="w-full h-60 bg-gray-300 flex items-center justify-center rounded-lg mb-3 text-gray-600 text-sm">
                    No Image
                </div>
            )}
            <h3 className="text-lg font-bold mb-2 text-black">{movie.title}</h3>
            <button
                onClick={onLike}
                className="px-4 py-2 bg-gradient-to-r from-red-400 via-red-600 to-red-800 text-white rounded-lg shadow hover:bg-red-700 transition-colors duration-200"
            >
                ❤️ {likes}
            </button>
        </div>
    );
}
export default MovieCard;