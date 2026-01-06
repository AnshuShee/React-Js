import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Gallery from "./components/Gallery";
import Nav from "./components/Nav";
import Cardholder from "./components/Cardholder";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("anshu shee");

  function handleClick() {
    setCount(count + 1);
    setName("Anshu Shee");
  }

  useEffect(() => {
    console.log(
      `The count variable's data changed that's why I got executed: ${count}`
    );
  }, [count]);

  return (
    <>
     <Nav logo="Props" about="AboutProps" />
    <BrowserRouter>
    

      <p>Name: {name}</p>
      <p>Count: {count}</p>
      <button type="button" onClick={handleClick}>
        Click Me
      </button>

      <Routes>
        <Route path="/" element={<h2></h2>} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/cardholder" element={<Cardholder />} />
      </Routes>
    </BrowserRouter></>
     
  );
}

export default App;
