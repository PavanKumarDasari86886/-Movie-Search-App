import { useEffect, useState } from "react";
import axios from "axios";

function Favorites() {
    const [favorites, setFavorites] =
        useState([]);

    useEffect(() => {
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        const response = await axios.get(
            "http://localhost:5000/favorites"
        );

        setFavorites(response.data);
    };

    const removeFavorite = async (id) => {
        await axios.delete(
            `http://localhost:5000/favorites/${id}`
        );

        fetchFavorites();
    };

    return (
        <div className="container">

            <h1>
                ❤️ Favorites (
                {favorites.length})
            </h1>

            <div className="movie-grid">
                {favorites.map((movie) => (
                    <div
                        className="movie-card"
                        key={movie.imdbID}
                    >
                        <img
                            src={movie.Poster}
                            alt={movie.Title}
                        />

                        <div className="movie-info">
                            <h3>{movie.Title}</h3>

                            <button
                                onClick={() =>
                                    removeFavorite(
                                        movie.imdbID
                                    )
                                }
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default Favorites;