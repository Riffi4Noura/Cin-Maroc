
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../services/movieApi";
import { Star, Clock } from "lucide-react";

function MovieCard({ movie }) {
  const title = movie.title || movie.name || "Sans titre";

  const poster = movie.manual
    ? movie.poster_path
    : movie.poster_path
      ? `${IMAGE_URL}${movie.poster_path}`
      : "https://placehold.co/500x750/171923/ffffff?text=No+Poster";

  const year = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "N/A";

  return (
    <Link to={`/film/${movie.id}`} className="movie-card">
      <div className="poster-container">
        <img
          src={poster || "https://placehold.co/500x750/171923/ffffff?text=No+Poster"}
          alt={title}
          className="movie-poster"
        />

        <span className="quality-badge">HD</span>
      </div>

      <div className="movie-info">
        <div className="movie-title-row">
          <h3>{title}</h3>
          <span className="movie-year">{year}</span>
        </div>

        <div className="movie-meta">
          {!movie.manual && (
            <span>
              <Star size={15} fill="currentColor" />
              {movie.vote_average?.toFixed(1) || "N/A"}
            </span>
          )}

          {movie.runtime && (
            <span>
              <Clock size={15} />
              {movie.runtime} min
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
