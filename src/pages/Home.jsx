
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import MovieCard from "../components/MovieCard";
import { useMovies } from "../context/MovieContext";

import {
  getPopularMovies,
  getMoroccanMovies
} from "../services/movieApi";

function Home() {
  const { myMovies } = useMovies();

  const [popularMovies, setPopularMovies] = useState([]);
  const [moroccanMovies, setMoroccanMovies] = useState([]);

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadInitialMovies() {
      try {
        setLoading(true);
        setError("");

        const [popular, moroccan] = await Promise.all([
          getPopularMovies(1),
          getMoroccanMovies(1)
        ]);

        setPopularMovies(popular.results);
        setMoroccanMovies(moroccan.results);
      } catch (err) {
        setError("Impossible de charger les films. Vérifiez votre connexion et votre API.");
      } finally {
        setLoading(false);
      }
    }

    loadInitialMovies();
  }, []);

  async function handleLoadMore() {
    try {
      setLoadingMore(true);

      const nextPage = page + 1;
      const data = await getPopularMovies(nextPage);

      setPopularMovies((previous) => [
        ...previous,
        ...data.results
      ]);

      setPage(nextPage);
    } catch (err) {
      setError("Impossible de charger plus de films.");
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            BIENVENUE SUR CINÉMAROC
          </span>

          <h1>
            Le cinéma à portée de <span className="yellow">main.</span>
          </h1>

          <p>
            Découvrez les meilleurs films marocains et internationaux.
            Recherchez vos films préférés et créez votre propre collection.
          </p>

          <Link to="/recherche" className="primary-btn">
            Découvrir les films
          </Link>
        </div>
      </section>

      {myMovies.length > 0 && (
        <section className="movie-section">
          <h2 className="section-title">
            <span className="yellow">♥</span> Ma collection
          </h2>

          <div className="movie-grid">
            {myMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      <section className="movie-section">
        <h2 className="section-title">
          <span className="yellow">🇲🇦</span> Cinéma Marocain
        </h2>

        {loading ? (
          <p className="message">Chargement des films marocains...</p>
        ) : moroccanMovies.length > 0 ? (
          <div className="movie-grid">
            {moroccanMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <p className="message">
            Aucun film marocain disponible pour le moment.
          </p>
        )}
      </section>

      <section className="movie-section">
        <h2 className="section-title">
          <span className="yellow">★</span> Films populaires
        </h2>

        {loading && (
          <p className="message">Chargement des films...</p>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        <div className="movie-grid">
          {popularMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {!loading && popularMovies.length > 0 && (
          <button
            className="load-more-btn"
            onClick={handleLoadMore}
            disabled={loadingMore}
          >
            {loadingMore ? "Chargement..." : "CHARGER PLUS"}
          </button>
        )}
      </section>
    </div>
  );
}

export default Home;
