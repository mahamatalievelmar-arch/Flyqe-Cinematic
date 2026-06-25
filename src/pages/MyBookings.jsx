import { useEffect, useState } from "react";
import { getBookings } from "../store/api";
import "./MyBookings.css";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    try {
      const data = await getBookings();
      setBookings(data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <h1>Мои билеты</h1>
      {bookings.length === 0 ? (
        <p className="empty-text">У вас ещё нет бронирований</p>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking.id} className="booking-item">
              <div className="booking-header">
                <span className="booking-title">{booking.movie}</span>
                <span className="booking-date">{booking.date}</span>
              </div>
              <div className="booking-details">
                <span className="booking-detail">
                  <strong>Сеанс:</strong> {booking.session}
                </span>
                <span className="booking-detail">
                  <strong>Места:</strong> {booking.seats?.join(", ")}
                </span>
                <span className="booking-detail">
                  <strong>Итого:</strong> {booking.total} сом
                </span>
                <span className="booking-detail">
                  <strong>Имя:</strong> {booking.customer?.firstName}{" "}
                  {booking.customer?.lastName}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
