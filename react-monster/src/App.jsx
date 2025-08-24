import React from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";
import Person from "./components/Person";
import Card from "./components/Card";

const App = () => {
  return (
    <>
      <Person name={"gaurav great Software engineer "} age={22}/>
      <Card>
        <h1>Card is one</h1>
        <h2>Card is two</h2>
      </Card>
    </>
  );
};



export default App;
