import React from 'react';
import { NavLink } from 'react-router-dom';
const Navbar = () => {
  return <div className='ui raised very padded container segment' style={{ marginTop: '80px' }}>
    <NavLink to='/home' className='ui black button'>Duke Walker.!</NavLink>
    <div className='ui right floated header'>
      <button className='ui button'><NavLink to='/home'>Home</NavLink></button>
      <button className='ui button'><NavLink to='/about'>About Us</NavLink></button>
      <button className='ui button'><NavLink to='/contact'>Contact Us</NavLink></button>
    </div>
  </div>
}

export default Navbar;