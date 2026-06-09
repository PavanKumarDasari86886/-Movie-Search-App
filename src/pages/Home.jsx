import { useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";

function Home() {
    const [searchTerm, setSearchTerm] =
        useState("");

    const [movies, setMovies] = useState([]);

    const [loading, setLoading] =
        useState(false);

    const searchMovies = async () => {
        if (!searchTerm) return;

        setLoading(true);

        try {
            const response = await axios.get(
                `https://www.omdbapi.com/?apikey=2be4fd46&s=${searchTerm}`
            );

            setMovies(response.data.Search || []);
        } catch (error) {
            console.log(error);
        }

        setLoading(false);
    };

    const addFavorite = async (movie) => {
        try {
            const existing = await axios.get(
                "http://localhost:5000/favorites"
            );

            const alreadyExists =
                existing.data.find(
                    (m) => m.imdbID === movie.imdbID
                );

            if (alreadyExists) {
                alert(
                    "Movie already in Favorites"
                );
                return;
            }

            await axios.post(
                "http://localhost:5000/favorites",
                movie
            );

            alert("Added To Favorites");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container">

            <div className="hero">
                <h1>
                    🎬 Search Your Favorite Movies
                </h1>
            </div>

            <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                searchMovies={searchMovies}
            />

            {loading && (
                <h2>Loading Movies...</h2>
            )}

            {!loading &&
                movies.length === 0 && (
                    <h2>
                        Search for a movie to begin
                    </h2>
                )}

            <div className="movie-grid">
                {movies.map((movie) => (
                    <MovieCard
                        key={movie.imdbID}
                        movie={movie}
                        addFavorite={addFavorite}
                    />
                ))}
            </div>
        </div>
    );
}

export default Home;