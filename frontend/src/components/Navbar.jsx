import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className="flex justify-content-center">
                    <Link to="/">Home</Link> 
                    <Link to="/about-us">About us</Link>
                    <Link to="contact">Contact us</Link>
                    <Link>Login</Link>
    </div>
  )
}

export default Navbar
