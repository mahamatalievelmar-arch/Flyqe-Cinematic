# Flyqe Cinematic 🎬

Online cinema ticket booking app built with Vite + React.

## Stack

- **Vite** — build tool
- **React 18** — UI
- **React Router DOM v6** — routing
- **Redux Toolkit** — global state (favourites, current booking)
- **React Redux** — connect store to components
- **React Hook Form** — checkout form with validation

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx / .css
│   └── MovieCard.jsx / .css
├── data/
│   └── movies.js          # movie list, sessions, seat generation
├── pages/
│   ├── Home.jsx / .css
│   ├── MovieDetail.jsx / .css
│   ├── Booking.jsx / .css
│   ├── Checkout.jsx / .css
│   ├── MyBookings.jsx / .css
│   └── Favourites.jsx
├── store/
│   ├── store.js
│   ├── favouritesSlice.js
│   └── bookingSlice.js
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Routes

| Path | Page |
|---|---|
| `/` | Home — movie grid |
| `/movie/:id` | Movie detail + sessions |
| `/booking/:id` | Seat map |
| `/checkout` | Order form |
| `/my-bookings` | Booking history |
| `/favourites` | Saved movies |

## Ticket price

300 сом per seat.
