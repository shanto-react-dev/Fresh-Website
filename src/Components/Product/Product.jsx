import React from 'react'
// ------ CSS Imports
import '../Product/Product.css'
// ------ Link Import From React-Router
import { Link } from 'react-router'
// ------ React Icons Import
import { IoStar } from "react-icons/io5"

const Product = () => {
  return (
    <>
        {/*------ Product Start ------*/}
            <div className="product">
                <div className="container">
                    <div className="product-area">
                        <div className="product-texts">
                            <h2>Best Seller Product</h2>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac neque, velit tortor quam at donec etiam bibendum sagittis. Libero tempor, lacus amet, scelerisque neque mauris odio risus nec. Nisl, parturient at morbi morbi sit arcu. At integer maecenas tortor non lectus.</p>
                            <div className="button">
                                <Link to={'/'}>SEE MORE</Link>
                            </div>
                        </div>
                        <div className="product-review">
                            <div className="product-part">
                                <div className="product-img">
                                    <img src="../public/Img/footer_img_1.png" alt="Footer Img" />
                                </div>
                                <div className="product-text">
                                    <div className="star">
                                        <IoStar />
                                        <IoStar />
                                        <IoStar />
                                        <IoStar />
                                        <IoStar />
                                    </div>
                                    <h3>Sweater Shirt</h3>
                                    <div className="price">
                                        <h5>$45.99</h5>
                                        <h4>$35.99</h4>
                                    </div>
                                </div>
                            </div>                       
                            <div className="product-part">
                                <div className="product-img">
                                    <img src="../public/Img/footer_img_2.png" alt="Footer Img" />
                                </div>
                                <div className="product-text">
                                    <div className="star">
                                        <IoStar />
                                        <IoStar />
                                        <IoStar />
                                        <IoStar />
                                        <IoStar />
                                    </div>
                                    <h3>Pants fashion</h3>
                                    <div className="price">
                                        <h5>$55</h5>
                                        <h4>$44.99</h4>
                                    </div>
                                </div>
                            </div>                       
                        </div>
                    </div>
                </div>
            </div>
        {/*------ Product End ------*/}
    </>
  )
}

export default Product