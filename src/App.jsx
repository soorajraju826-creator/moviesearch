import { useEffect, useState } from "react";
import "./App.css";

const API_KEY = "f28eabc0";

function App() {
  const [searchText, setSearchText] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchMovies = async (event) => {
    event.preventDefault();

    if (searchText.trim() === "") {
      return;
    }

    setLoading(true);
    setError("");
    setMovies([]);
    setSelectedMovie(null);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(
          searchText
        )}&apikey=${API_KEY}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError("Movie not found");
      }
    } catch (error) {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  useEffect(() => {
    if (!selectedMovie) {
      return;
    }

    const getMovieDetails = async () => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?i=${selectedMovie.imdbID}&apikey=${API_KEY}`
        );

        const data = await response.json();

        if (data.Response === "True") {
          setSelectedMovie(data);
        }
      } catch (error) {
        setError("Unable to load movie details.");
      }
    };

    getMovieDetails();
  }, [selectedMovie?.imdbID]);

  return (
    <div className="app">
      <h1>🎬 Movie Search App</h1>

      <form onSubmit={searchMovies} className="search-box">
        <input
          type="text"
          placeholder="Search movie title..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {loading && <p className="message">Searching...</p>}

      {error && <p className="error">{error}</p>}

      {movies.length > 0 && (
        <div className="movie-results">
          {movies.map((movie) => (
            <div
              className="movie-card"
              key={movie.imdbID}
              onClick={() => setSelectedMovie(movie)}
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Poster"
                }
                alt={movie.Title}
              />

              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
            </div>
          ))}
        </div>
      )}

      {selectedMovie && selectedMovie.Plot && (
        <div className="movie-details">
          <img
            className="poster"
            src={
              selectedMovie.Poster !== "N/A"
                ? selectedMovie.Poster
                : "https://via.placeholder.com/300x450?text=No+Poster"
            }
            alt={selectedMovie.Title}
          />

          <div className="details">
            <h2>{selectedMovie.Title}</h2>

            <p>
              <strong>Release Year:</strong> {selectedMovie.Year}
            </p>

            <p>
              <strong>Rating:</strong> ⭐ {selectedMovie.imdbRating}
            </p>

            <p>
              <strong>Plot:</strong> {selectedMovie.Plot}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;