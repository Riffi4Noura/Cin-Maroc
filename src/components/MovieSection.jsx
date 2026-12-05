
import MovieCard from "./MovieCard";

function MovieSection({ title, movies }) {
  return (
    <section className="container">
      <h2 className="page-title">{title}</h2>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default MovieSection;
