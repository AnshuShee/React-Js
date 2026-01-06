import React from 'react'
import { Link } from 'react-router-dom'


export default function Nav() {
  return (
    <div>
       <div className='navbar'>
    <div className='Logo'>
      <h1>MyLOGO</h1>
    </div>
    <div className='link'>
      <Link to="./Cardholder">Home</Link>
      <p>About Us</p>
      <p>Contact Us</p>
    </div>

    <div className='menubar'>
      <p className='bar'></p>
      <p className='bar'></p>
      <p className='bar'></p>
    </div>
  </div>
    </div>
  )
}
