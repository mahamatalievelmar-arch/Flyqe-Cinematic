import { useEffect, useMemo, useState } from "react";
import MovieCard from "../components/MovieCard";
import { GENRES } from "../data/movies";
import { getMovies } from "../store/api";
import "./Home.css";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  async function loadMovies() {
    try {
      const data = await getMovies();
      setMovies(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesGenre = genre === "All" || movie.genre === genre;
      return matchesSearch && matchesGenre;
    });
  }, [movies, search, genre]);

  if (loading) return <h2>Загрузка фильмов...</h2>;

  return (
    <div>
      <h1>В прокате</h1>
      <div className="controls">
        <input
          type="text"
          placeholder="Поиск фильма..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>
      <div className="movies-grid">
        {filteredMovies.length === 0 ? (
          <p className="empty-text">Фильмы не найдены</p>
        ) : (
          filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        )}
      </div>
    </div>
  );
}
