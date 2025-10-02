import React from 'react'
// ------ CSS Imports
import '../Collections/Collections.css'
// ------ Link Import From React-Router
import { Link } from 'react-router'

const Collections = () => {
  return (
    <>
        {/*------ Collections Start ------*/}
            <div className="collections">
                <div className="container">
                    <div className="collections-area">
                        <div className="collections-texts">
                            <h1>New Collection</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </div>
                        <div className="collections-imges">
                            <div className="img-part">
                                <img src="../public/Img/collection_1.png" alt="sweats" /> 
                                <Link to={'/'}>Sweater</Link>                
                            </div>
                            <div className="img-part">
                                <img src="../public/Img/collection_2.png" alt="sweats" /> 
                                <Link to={'/'}>Jeans</Link>                
                            </div>
                            <div className="img-part">
                                <img src="../public/Img/collection_3.png" alt="sweats" /> 
                                <Link to={'/'}>Baskets</Link>                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        {/*------ Collections End ------*/}
    </>
  )
}

export default Collections