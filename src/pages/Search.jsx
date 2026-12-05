
import { useState } from "react";
import {
  searchMovies,
  getMoroccanMovies
} from "../services/movieApi";

import MovieCard from "../components/MovieCard";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);

  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("search");

  async function handleSearch(e) {
    e.preventDefault();

    if (!query.trim()) {
      setError("Veuillez saisir le nom d'un film.");
      return;
    }

    try {
      setMode("search");
      setError("");
      setLoading(true);
      setSearched(true);

      const data = await searchMovies(query.trim());

      setMovies(data.results);
      setTotalResults(data.total_results);
    } catch (err) {
      setError("Une erreur est survenue.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleMoroccanMovies() {
    try {
      setMode("moroccan");
      setError("");
      setLoading(true);
      setSearched(true);
      setQuery("");

      const data = await getMoroccanMovies();

      setMovies(data.results);
      setTotalResults(data.total_results);
    } catch (err) {
      setError("Impossible de charger les films marocains.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container">

      <h1 className="page-title">
        🎬 Découvrir les films
      </h1>

      <div className="search-tabs">

        <button
          className={mode === "search" ? "tab-btn active" : "tab-btn"}
          onClick={() => {
            setMode("search");
            setMovies([]);
            setSearched(false);
            setError("");
          }}
        >
          🔎 Recherche
        </button>

        <button
          className={mode === "moroccan" ? "tab-btn active" : "tab-btn"}
          onClick={handleMoroccanMovies}
        >
          🇲🇦 Films marocains
        </button>

      </div>

      {mode === "search" && (
        <form className="search-form" onSubmit={handleSearch}>

          <input
            className="search-input"
            type="text"
            placeholder="Exemple : Batman..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button className="primary-btn" type="submit">
            Rechercher
          </button>

        </form>
      )}

      {error && <p className="error">{error}</p>}

      {loading && (
        <p className="message">Chargement en cours...</p>
      )}

      {searched && !loading && (
        <>
          <h3>
            {mode === "moroccan"
              ? "🇲🇦 Films marocains"
              : "Résultats de recherche"}
            {" : "}
            {totalResults}
          </h3>

          {movies.length > 0 ? (
            <div className="movie-grid">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <p className="message">
              Aucun film trouvé.
            </p>
          )}
        </>
      )}

    </section>
  );
}

export default Search;
