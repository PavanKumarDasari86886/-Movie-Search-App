import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function MovieDetails() {
    const { id } = useParams();

    const [movie, setMovie] =
        useState(null);

    useEffect(() => {
        fetchMovie();
    }, []);

    const fetchMovie = async () => {
        const response = await axios.get(
            `https://www.omdbapi.com/?apikey=2be4fd46&i=${id}`
        );

        setMovie(response.data);
    };

    if (!movie)
        return <h2>Loading...</h2>;

    return (
        <div className="details-container">

            <img
                src={movie.Poster}
                alt={movie.Title}
            />

            <div className="details-info">

                <h1>{movie.Title}</h1>

                <p>
                    <strong>Year:</strong>
                    {" "}
                    {movie.Year}
                </p>

                <p>
                    <strong>Genre:</strong>
                    {" "}
                    {movie.Genre}
                </p>

                <p>
                    <strong>Runtime:</strong>
                    {" "}
                    {movie.Runtime}
                </p>

                <p>
                    <strong>Director:</strong>
                    {" "}
                    {movie.Director}
                </p>

                <p>
                    <strong>Actors:</strong>
                    {" "}
                    {movie.Actors}
                </p>

                <p>
                    <strong>IMDb:</strong>
                    {" "}
                    ⭐ {movie.imdbRating}
                </p>

                <p>
                    <strong>Plot:</strong>
                    {" "}
                    {movie.Plot}
                </p>

            </div>

        </div>
    );
}

export default MovieDetails;