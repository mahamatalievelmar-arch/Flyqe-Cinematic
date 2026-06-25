import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getFavourites, addFavourite, removeFavourite } from "../store/api";
import "./MovieCard.css";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();
  const [favId, setFavId] = useState(null);

  const checkFavourite = useCallback(async () => {
    const favourites = await getFavourites();
    const found = favourites.find((item) => item.movieId === movie.id);
    if (found) setFavId(found.id);
  }, [movie.id]);

  useEffect(() => {
    checkFavourite();
  }, [checkFavourite]);

  async function toggleFavourite(e) {
    e.stopPropagation();
    if (favId) {
      await removeFavourite(favId);
      setFavId(null);
    } else {
      const data = await addFavourite(movie.id);
      setFavId(data.id);
    }
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={movie.poster} alt={movie.title} />
        <button className="fav-btn" onClick={toggleFavourite}>
          {favId ? "❤️" : "🤍"}
        </button>
      </div>
      <div className="movie-info">
        <p className="movie-title">{movie.title}</p>
        <div className="movie-meta">
          <span>{movie.genre}</span>
          <span>{movie.duration}</span>
        </div>
        <button
          className="details-btn"
          onClick={() => navigate(`/movie/${String(movie.id)}`)}
        >
          Подробнее
        </button>
      </div>
    </div>
  );
}
