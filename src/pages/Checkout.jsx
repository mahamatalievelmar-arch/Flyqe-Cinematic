import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { clearAll } from "../store/bookingSlice";
import { createBooking } from "../store/api";
import { TICKET_PRICE } from "../data/movies";
import "./Checkout.css";

export default function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [success, setSuccess] = useState(false);
  const { movieId, movieTitle, session, selectedSeats } = useSelector(
    (state) => state.booking,
  );
  const { register, handleSubmit } = useForm();

  async function onSubmit(data) {
    const booking = {
      movieId,
      movie: movieTitle,
      session,
      seats: selectedSeats,
      total: selectedSeats.length * TICKET_PRICE,
      date: new Date().toLocaleString(),
      customer: data,
    };
    await createBooking(booking);
    dispatch(clearAll());
    setSuccess(true);
  }

  if (success) {
    return (
      <div className="success-card">
        <div className="success-icon">🎬</div>
        <h2>Бронирование успешно!</h2>
        <p>Ваши билеты подтверждены.</p>
        <button className="submit-btn" onClick={() => navigate("/my-bookings")}>
          Мои билеты
        </button>
      </div>
    );
  }
  
  const hasSeats = selectedSeats.length > 0;

  return (
    <div>
      <h1>Оформление заказа</h1>

      {!hasSeats ? (
        <div>
          <p style={{ color: "var(--muted)", marginBottom: "1rem" }}>
            Места не выбраны. Вернитесь и выберите места.
          </p>
          <button className="submit-btn" onClick={() => navigate(-1)}>
            ← Назад к выбору мест
          </button>
        </div>
      ) : (
        <>
          <div className="order-summary">
            <div className="summary-line">
              <span>Фильм</span>
              <span>{movieTitle}</span>
            </div>
            <div className="summary-line">
              <span>Сеанс</span>
              <span>{session}</span>
            </div>
            <div className="summary-line">
              <span>Места</span>
              <span>{selectedSeats.join(", ")}</span>
            </div>
            <div className="summary-line total-line">
              <span>Итого</span>
              <span>{selectedSeats.length * TICKET_PRICE} сом</span>
            </div>
          </div>
          <div className="form-card">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Имя</label>
                  <input
                    placeholder="Иван"
                    {...register("firstName", { required: true })}
                  />
                </div>
                <div className="form-field">
                  <label>Фамилия</label>
                  <input
                    placeholder="Иванов"
                    {...register("lastName", { required: true })}
                  />
                </div>
                <div className="form-field full">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="ivan@example.com"
                    {...register("email", { required: true })}
                  />
                </div>
                <div className="form-field full">
                  <label>Телефон</label>
                  <input
                    type="tel"
                    placeholder="+996 700 000 000"
                    {...register("phone")}
                  />
                </div>
              </div>
              <button type="submit" className="submit-btn">
                Подтвердить бронирование
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
