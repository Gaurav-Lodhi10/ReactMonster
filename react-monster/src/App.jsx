import React, { useState } from 'react';

const App = () => {
  const [movie, setMovie] = useState({
    title: "Equalizer 3",
    rating: 7,
  });

  const [newRating, setNewRating] = useState(""); // default is empty string

  // update temp rating from input field
  const handleInputChange = (e) => {
    setNewRating(e.target.value);
  };

  // update actual movie rating when button is clicked
  const changeRating = () => {
    setMovie({
      ...movie,
      rating: newRating,
    });
    setNewRating(""); // optionally clear input after submission
  };

  return (
    <section>
      <h1>Movie Title: {movie.title}</h1>
      <h3>Rating: {movie.rating}</h3>

      <input
        type="text"
        onChange={handleInputChange}
        value={newRating}
        placeholder="Enter new rating"
      />

      <button onClick={changeRating}>Change Rating</button>
    </section>
  );
};

export default App;
