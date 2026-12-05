
const BASE_URL = "https://api.themoviedb.org/3";

export const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

async function apiRequest(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    }
  });

  if (!response.ok) {
    throw new Error(`Erreur API TMDb : ${response.status}`);
  }

  return response.json();
}

// Films populaires
export async function getPopularMovies(page = 1) {
  return apiRequest(
    `/movie/popular?language=fr-FR&page=${page}`
  );
}

// Recherche des films
export async function searchMovies(query, page = 1) {
  return apiRequest(
    `/search/movie?language=fr-FR&query=${encodeURIComponent(query)}&page=${page}`
  );
}

// Détails d'un film
export async function getMovieDetails(id) {
  return apiRequest(
    `/movie/${id}?language=fr-FR&append_to_response=credits`
  );
}

// Films marocains
export async function getMoroccanMovies(page = 1) {
  return apiRequest(
    `/discover/movie?language=fr-FR&with_origin_country=MA&page=${page}`
  );
}
