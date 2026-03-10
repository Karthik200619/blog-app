import React from 'react'
import { NavLink } from 'react-router'
import { navbarClass } from '../styles/common.js'

function Header() {
  return (
    <nav className={navbarClass} >
        <ul className='flex gap-5  '>
            <li><NavLink to=''>Home</NavLink></li>
            <li><NavLink to='login'>Login </NavLink></li>
            <li><NavLink to='register'>SignUp </NavLink></li>
        </ul>

    </nav>
  )
}

export default Header