import { useState } from 'react'
import {BrowerRouter,Routes, Route} from "react-router-dom"
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Gallery from './components/Gallery'
import Nav from './components/Nav' 
import Cardholder from './components/Cardholder'

import './App.css'
function App() {
  var[count,setCount]=useState(0);
  var[name,setName]=useState("anshu shee")


  function handleClick(){
    setCount(count+1)
    setName("Anshu Shee")
  }

  return (
  <>
  <Nav logo = "Props" about = "AboutProps"/>
  <BrowerRouter>
  <Routes>
    <Route path='./components/Gallery' element={<Gallery/>}></Route>
    <Route path='./components/Cardholder' element={<Cardholder/>}></Route>
  </Routes>
  </BrowerRouter>

  <Cardholder image = "" title=""/>
  <p>Name:{name} {count}</p>
   <p>Count:{count}</p>
   <button type="button" onClick={handleClick}>ClickMe </button>
  </>

  );
 
}

export default App
