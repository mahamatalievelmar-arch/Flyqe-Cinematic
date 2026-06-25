const API_URL = "https://a9a1817e1eae259e.mokky.dev";

export async function getMovies() {
  const res = await fetch(`${API_URL}/movies`);

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }

  return await res.json();
}

export async function getMovie(id) {
  const res = await fetch(`${API_URL}/movies/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch movie");
  }

  return await res.json();
}

export async function getFavourites() {
  const res = await fetch(`${API_URL}/favourites`);

  if (!res.ok) {
    throw new Error("Failed to fetch favourites");
  }

  return await res.json();
}

export async function addFavourite(movieId) {
  const res = await fetch(`${API_URL}/favourites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ movieId }),
  });

  if (!res.ok) {
    throw new Error("Failed to add favourite");
  }

  return await res.json();
}

export async function removeFavourite(id) {
  const res = await fetch(`${API_URL}/favourites/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to remove favourite");
  }

  return true;
}

export async function getBookings() {
  const res = await fetch(`${API_URL}/bookings`);

  if (!res.ok) {
    throw new Error("Failed to fetch bookings");
  }

  return await res.json();
}

export async function createBooking(booking) {
  const res = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(booking),
  });

  if (!res.ok) {
    throw new Error("Failed to create booking");
  }

  return await res.json();
}
