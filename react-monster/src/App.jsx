// import React, { useState } from 'react'

// const App=()=>{
//   const [friend, SetFriend]=useState(['Alex', 'John', 'Alice']);
//   const [input, setInput]=useState("");
  
//   const removeFriend=()=>SetFriend(friend.filter((f)=>f!=='John'))
//   const updateFriend=()=>SetFriend(friend.map(f=> f==='Alex' ? 'Alex Smith':f));
//   const handleinputchange=(e)=>{
//     setInput(e.target.value)

//   }
//   const addFriend=()=>{
//     if(input.trim()!==''){
//       SetFriend([...friend,input]);
//       setInput('');
//     }

//   }
//   return (
//     <>
//       {friend.map((f)=>(
//         <li key={Math.random()}>{f} </li>
//       ))}
//       <input type="text" onChange={handleinputchange} value={input}/>
      
//       <button onClick={addFriend}>addOneFriend</button>
//       <button onClick={removeFriend}>removeFriend</button>
//       <button onClick={updateFriend}>updateFriend</button>
//     </>
//   )



// }
// export default App;

import React, { useState } from "react";

const App = () => {
  const [movies, setMovies] = useState([
    { id: 1, name: "Gaurav ki life", rating: 10 },
    { id: 2, name: "Gaurav ki love-life", rating: 10 },
  ]);

  // store temporary ratings separately (id -> value)
  const [tempRatings, setTempRatings] = useState({});

  const handleChange = (e, id) => {
    setTempRatings({
      ...tempRatings,
      [id]: e.target.value, // keep unsaved rating here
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
  };

  return (
    <>
      {movies.map((m) => (
        <li key={m.id}>
          <h1>Movie: {m.name}</h1>
          <h1>Rating: {m.rating}</h1>

          {/* input shows either temp rating (if typed) or current rating */}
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
