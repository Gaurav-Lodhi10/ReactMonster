import { useState } from "react";
import ExampleThree from "./components/ExampleThree";

import TodoList from "./components/TodoList";

const App = () => {
  const [count,setCount]=useState(0);
  return (
    <>
     <TodoList/>
    </>
  )
};

export default App; 
