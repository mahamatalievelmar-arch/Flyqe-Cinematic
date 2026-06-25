import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        Flyqe Кино
      </NavLink>
      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Фильмы
        </NavLink>
        <NavLink
          to="/favourites"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Избранное
        </NavLink>
        <NavLink
          to="/my-bookings"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Мои билеты
        </NavLink>
      </div>
    </nav>
  );
}
