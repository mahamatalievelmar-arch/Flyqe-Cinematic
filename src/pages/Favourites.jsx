import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getMovies, getFavourites } from "../store/api";

export default function Favourites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    loadFavourites();
  }, []);

  async function loadFavourites() {
    try {
      const favourites = await getFavourites();
      const allMovies = await getMovies();
      const ids = favourites.map((item) => item.movieId);
      setMovies(allMovies.filter((movie) => ids.includes(movie.id)));
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <h1>Избранное</h1>
      {movies.length === 0 ? (
        <p className="empty-text">Нет избранных фильмов</p>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
