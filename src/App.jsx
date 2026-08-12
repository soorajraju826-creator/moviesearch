import { useState } from "react";
import "./App.css";

const API_KEY = "f28eabc0";

function App() {
  const [search, setSearch] = useState("");
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchMovie = async () => {
    if (search.trim() === "") {
      return;
    }

    setLoading(true);
    setMovie(null);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(
          search
        )}&apikey=${API_KEY}`
      );

      const data = await response.json();

      console.log("Search API:", data);

      if (data.Response === "False") {
        setError("Movie not found");
        setLoading(false);
        return;
      }

      const imdbID = data.Search[0].imdbID;

      const movieResponse = await fetch(
        `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`
      );

      const movieData = await movieResponse.json();

      console.log("Movie API:", movieData);

      if (movieData.Response === "False") {
        setError("Movie not found");
      } else {
        setMovie(movieData);
      }
    } catch (error) {
      console.log("Error:", error);
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <h1>🎬 Movie Search App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter movie name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={searchMovie}>Search</button>
      </div>

      {loading && <h2>Searching...</h2>}

      {error && <h2>{error}</h2>}

      {movie && !loading && (
        <div className="movie-card">
          <img src={movie.Poster} alt={movie.Title} />

          <div className="movie-info">
            <h2>{movie.Title}</h2>

            <p>
              <strong>Release Year:</strong> {movie.Year}
            </p>

            <p>
              <strong>Rating:</strong> ⭐ {movie.imdbRating}
            </p>

            <p>
              <strong>Plot:</strong> {movie.Plot}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;