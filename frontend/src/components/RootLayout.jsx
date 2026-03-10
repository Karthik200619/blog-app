import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router'
import { pageWrapper } from '../styles/common'



function RootLayout() {
  
  return (
    <div>
      <Header />
      <div className={pageWrapper} >
       
        <Outlet />
      </div>
    </div>
  )
}

export default RootLayout