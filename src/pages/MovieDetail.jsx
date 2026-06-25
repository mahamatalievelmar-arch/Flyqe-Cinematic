import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setMovie, setSession, clearSeats } from "../store/bookingSlice";
import { getMovie } from "../store/api";
import { SESSIONS } from "../data/movies";
import "./MovieDetail.css";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [movie, setMovieData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadMovie();
  }, [id]);

  async function loadMovie() {
    try {
      setLoading(true);
      setError("");
      const data = await getMovie(id);
      if (!data || data.error) throw new Error("Фильм не найден");
      setMovieData(data);
    } catch (err) {
      console.error(err);
      setError("Фильм не найден");
    } finally {
      setLoading(false);
    }
  }

  function chooseSession(session) {
    dispatch(setMovie({ id: movie.id, title: movie.title }));
    dispatch(setSession(session));
    dispatch(clearSeats());
    navigate(`/booking/${movie.id}`);
  }

  if (loading) return <h2>Загрузка...</h2>;

  if (error)
    return (
      <div>
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Назад
        </button>
        <h2>{error}</h2>
      </div>
    );

  return (
    <div>
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Назад
      </button>
      <div className="movie-detail">
        <div className="poster-large">
          <img src={movie.poster} alt={movie.title} />
        </div>
        <div className="detail-info">
          <h1>{movie.title}</h1>
          <div className="detail-badges">
            <span className="detail-badge">{movie.genre}</span>
            <span className="detail-badge">{movie.duration}</span>
            <span className="detail-badge">{movie.year}</span>
          </div>
          <p className="description">{movie.description}</p>
          <div className="sessions">
            <h3>Сеансы</h3>
            <div className="sessions-grid">
              {SESSIONS.map((session) => (
                <button
                  key={session}
                  className="session-btn"
                  onClick={() => chooseSession(session)}
                >
                  {session}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
