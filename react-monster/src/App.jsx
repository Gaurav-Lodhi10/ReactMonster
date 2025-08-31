import React, { useState } from "react";

const App = () => {
  const [movies, setMovies] = useState([
    { id: 1, name: "Gaurav ki life", rating: 10 },
    { id: 2, name: "Gaurav ki love-life", rating: 10 },
  ]);

  // temporary ratings for inputs
  const [tempRatings, setTempRatings] = useState({});

  const handleChange = (e, id) => {
    setTempRatings({
      ...tempRatings,
      [id]: e.target.value,
    });
  };

  const applyRating = (id) => {
    setMovies(
      movies.map((m) =>
        m.id === id
          ? { ...m, rating: Number(tempRatings[id] ?? m.rating) }
          : m
      )
    );

    // optionally clear temp rating after apply
    setTempRatings((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  return (
    <>
      {movies.map((m) => (
        <li key={m.id}>
          <h1>Movie: {m.name}</h1>
          <h1>Rating: {m.rating}</h1>

          <input
            type="number"
            value={tempRatings[m.id] ?? m.rating}
            onChange={(e) => handleChange(e, m.id)}
          />

          <button onClick={() => applyRating(m.id)}>Apply</button>
        </li>
      ))}
    </>
  );
};

export default App;
