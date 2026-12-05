
import { createContext, useContext, useEffect, useState } from "react";

const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [myMovies, setMyMovies] = useState(() => {
    const savedMovies = localStorage.getItem("cineMarocMovies");

    return savedMovies ? JSON.parse(savedMovies) : [];
  });

  useEffect(() => {
    localStorage.setItem("cineMarocMovies", JSON.stringify(myMovies));
  }, [myMovies]);

    function addMovie(movie) {
    const newMovie = {
        ...movie,
        id: Date.now(),
        manual: true
    };

    setMyMovies((previousMovies) => [
        newMovie,
        ...previousMovies
    ]);

    return newMovie;
    }

  function deleteMovie(id) {
    setMyMovies((previousMovies) =>
      previousMovies.filter((movie) => movie.id !== id)
    );
  }

  return (
    <MovieContext.Provider
      value={{ myMovies, addMovie, deleteMovie }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export function useMovies() {
  return useContext(MovieContext);
}
