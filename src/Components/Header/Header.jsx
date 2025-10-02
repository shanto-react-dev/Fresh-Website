import React from 'react'
// ------ CSS Imports
import '../Header/Header.css'
// ------ Link Import From React-Router
import { Link } from 'react-router'

const Header = () => {
  return (
    <>
      {/*------ Header Start ------*/}
        <div className="header">
          <div className="container">
            <div className="header-area">
              <div className="header-logo">
                <img src="../public/Img/logo.png" alt="logo" />
              </div>
              <div className="header-menu">
                <ul>
                  <li><Link to={'/'}>Men</Link></li>
                  <li><Link to={'/'}>Woman</Link></li>
                  <li><Link to={'/'}>Kids</Link></li>
                  <li><Link to={'/'}>Collection</Link></li>
                  <li><Link to={'/'}>Trends</Link></li>
                </ul>
              </div>
              <div className="header-button">
                <Link to={'/'}>Login</Link>
                <Link to={'/'}>Sign up</Link>
              </div>
            </div>
          </div>
        </div>
      {/*------ Header End ------*/}
    </>
  )
}

export default Header