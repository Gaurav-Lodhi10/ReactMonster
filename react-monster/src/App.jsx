import React, { useState } from 'react'

const App=()=>{
  const [friend, SetFriend]=useState(['Alex', 'John', 'Alice']);
  const [input, setInput]=useState("");
  
  const removeFriend=()=>SetFriend(friend.filter((f)=>f!=='John'))
  const updateFriend=()=>SetFriend(friend.map(f=> f==='Alex' ? 'Alex Smith':f));
  const handleinputchange=(e)=>{
    setInput(e.target.value)

  }
  const addFriend=()=>{
    if(input.trim()!==''){
      SetFriend([...friend,input]);
      setInput('');
    }

  }
  return (
    <>
      {friend.map((f)=>(
        <li key={Math.random()}>{f} </li>
      ))}
      <input type="text" onChange={handleinputchange} value={input}/>
      
      <button onClick={addFriend}>addOneFriend</button>
      <button onClick={removeFriend}>removeFriend</button>
      <button onClick={updateFriend}>updateFriend</button>
    </>
  )



}
export default App;