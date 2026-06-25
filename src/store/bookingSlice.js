import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  movieId: null,
  movieTitle: null,
  session: null,
  selectedSeats: [],
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setMovie(state, action) {
      state.movieId = action.payload.id;
      state.movieTitle = action.payload.title;
    },
    setSession(state, action) {
      state.session = action.payload;
    },
    toggleSeat(state, action) {
      const seat = action.payload;
      if (state.selectedSeats.includes(seat)) {
        state.selectedSeats = state.selectedSeats.filter((s) => s !== seat);
      } else {
        state.selectedSeats.push(seat);
      }
    },
    clearSeats(state) {
      state.selectedSeats = [];
    },
    clearAll(state) {
      state.movieId = null;
      state.movieTitle = null;
      state.session = null;
      state.selectedSeats = [];
    },
  },
});

export const { setMovie, setSession, toggleSeat, clearSeats, clearAll } =
  bookingSlice.actions;

export default bookingSlice.reducer;
