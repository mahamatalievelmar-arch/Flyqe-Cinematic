import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ROWS, COLS, TICKET_PRICE } from "../data/movies";
import { getMovie, getBookings } from "../store/api";
import { toggleSeat } from "../store/bookingSlice";
import "./Booking.css";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [movie, setMovie] = useState(null);
  const [takenSeats, setTakenSeats] = useState([]);
  const { session, selectedSeats } = useSelector((state) => state.booking);

  useEffect(() => {
    loadData();
  }, [id, session]);

  async function loadData() {
    try {
      const data = await getMovie(id);
      setMovie(data);

      const bookings = await getBookings();
      const taken = bookings
        .filter(
          (b) => String(b.movieId) === String(id) && b.session === session,
        )
        .flatMap((b) => b.seats ?? []);
      setTakenSeats(taken);
    } catch (error) {
      console.log(error);
    }
  }

  function getSeatStatus(seatId) {
    if (takenSeats.includes(seatId)) return "taken";
    if (selectedSeats.includes(seatId)) return "selected";
    return "free";
  }

  if (!movie) return <h2>Загрузка...</h2>;

  console.log("Redux state:", { movieId: session, selectedSeats });
  return (
    <div>
      <button className="back-btn" onClick={() => navigate(`/movie/${id}`)}>
        ← Назад к фильму
      </button>
      <h2>Выберите места</h2>
      <p className="subtitle">
        {movie.title}
        {session ? ` · ${session}` : ""}
      </p>
      <div className="booking-layout">
        <div className="seats-section">
          <div className="screen">ЭКРАН</div>
          <div className="seats-grid">
            {ROWS.map((row) => (
              <div key={row} className="seat-row">
                <div className="row-label">{row}</div>
                {COLS.map((col) => {
                  const seatId = `${row}${col}`;
                  const status = getSeatStatus(seatId);
                  return (
                    <div
                      key={seatId}
                      title={seatId}
                      className={`seat ${status}`}
                      onClick={() =>
                        status !== "taken" && dispatch(toggleSeat(seatId))
                      }
                    >
                      {status === "selected" ? "✓" : ""}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="seat-legend">
            <div className="legend-item">
              <div className="legend-dot free-dot"></div>Свободно
            </div>
            <div className="legend-item">
              <div className="legend-dot taken-dot"></div>Занято
            </div>
            <div className="legend-item">
              <div className="legend-dot selected-dot"></div>Выбрано
            </div>
          </div>
        </div>
        <div className="sidebar">
          <h3>Ваш выбор</h3>
          <div className="selected-seats">
            {selectedSeats.length === 0 ? (
              <p className="empty-msg">Выберите места</p>
            ) : (
              selectedSeats.map((seat) => (
                <span key={seat} className="seat-tag">
                  {seat}
                </span>
              ))
            )}
          </div>
          <div className="summary-row">
            <span>Билетов</span>
            <span>{selectedSeats.length}</span>
          </div>
          <div className="summary-row">
            <span>Цена за билет</span>
            <span>{TICKET_PRICE} сом</span>
          </div>
          <div className="summary-row total">
            <span>Итого</span>
            <span>{selectedSeats.length * TICKET_PRICE} сом</span>
          </div>
          <button
            className="checkout-btn"
            disabled={selectedSeats.length === 0}
            onClick={() => navigate("/checkout")}
          >
            Перейти к оплате
          </button>
        </div>
      </div>
    </div>
  );
}
