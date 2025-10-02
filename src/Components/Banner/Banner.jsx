import React from 'react'
// ------ CSS Imports
import '../Banner/Banner.css'
// ------ Link Import From React-Router
import { Link } from 'react-router'

const Banner = () => {
  return (
    <>
      {/*------ Banner Start ------*/}
        <div className="banner">
          <div className="container">
            <div className="banner-part">
              <div className="banner-texts">
                <h1>Find The Best Fashion Style   For You</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu ornare rhoncus, elementum non viverra. </p>
                <div className="button">
                  <Link to={'/'}>SHOP NOW</Link>
                </div>
              </div>
              <div className="banner-img">
                <img src="../public/Img/banner.png" alt="banner" />
              </div>
            </div>
          </div>
        </div>
      {/*------ Banner End ------*/}
    </>
  )
}

export default Banner