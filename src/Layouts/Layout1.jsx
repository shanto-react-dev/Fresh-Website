import React from 'react'
// ------ Outlet Import From React-Router
import { Outlet } from 'react-router'
// ------ Components Import
import Header from '../Components/Header/Header'

const Layout1 = () => {
  return (
    <>
      {/*------ Header ------*/}
      <Header />

      {/*------ Outlet ------*/}
      <Outlet />
    </>
  )
}

export default Layout1