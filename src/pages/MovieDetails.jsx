
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { getMovieDetails, IMAGE_URL } from "../services/movieApi";
import { useMovies } from "../context/MovieContext";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { myMovies, deleteMovie } = useMovies();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const manualMovie = myMovies.find(
    (item) => String(item.id) === String(id)
  );

  useEffect(() => {
    async function loadDetails() {
      if (manualMovie) {
        setMovie(manualMovie);
        setLoading(false);
        return;
      }

      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (err) {
        setError("Film introuvable.");
      } finally {
        setLoading(false);
      }
    }

    loadDetails();
  }, [id, manualMovie]);

  function handleDelete() {
    deleteMovie(Number(id));
    navigate("/");
  }

  if (loading) {
    return <p className="message container">Chargement...</p>;
  }

  if (error || !movie) {
    return (
      <p className="error container">
        {error || "Film introuvable"}
      </p>
    );
  }

  const poster = movie.manual
    ? movie.poster_path
    : `${IMAGE_URL}${movie.poster_path}`;

  const director = movie.credits?.crew?.find(
    (person) => person.job === "Director"
  );

  const cast = movie.credits?.cast?.slice(0, 5) || [];

  return (
    <section className="container details-layout">
      <div>
        <img
          src={
            poster ||
            "https://placehold.co/500x750?text=No+Poster"
          }
          alt={movie.title}
          className="details-poster"
        />
      </div>

      <div className="details-content">
        <h1>{movie.title}</h1>

        <p>{movie.overview}</p>

        <p>
          <strong>Date de sortie :</strong>{" "}
          {movie.release_date || "Non précisée"}
        </p>

        {!movie.manual && (
          <>
            <p>
              <strong>Note :</strong> ⭐{" "}
              {movie.vote_average?.toFixed(1)}
            </p>

            <p>
              <strong>Durée :</strong>{" "}
              {movie.runtime || "Non précisée"} minutes
            </p>

            <p>
              <strong>Genres :</strong>{" "}
              {movie.genres?.map((genre) => genre.name).join(", ")}
            </p>

            <p>
              <strong>Réalisateur :</strong>{" "}
              {director?.name || "Non précisé"}
            </p>

            <p>
              <strong>Acteurs :</strong>{" "}
              {cast.map((person) => person.name).join(", ")}
            </p>
          </>
        )}

        {movie.manual && (
          <button
            className="primary-btn"
            onClick={handleDelete}
            style={{ background: "#e63946" }}
          >
            Supprimer ce film
          </button>
        )}
      </div>
    </section>
  );
}

export default MovieDetails;
