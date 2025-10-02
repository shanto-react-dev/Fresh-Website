import React from 'react'
// ------ CSS Imports
import '../Fashion/Fashion.css'
// ------ CountUp Import From React-Countup
import CountUp from 'react-countup'

const Fashion = () => {
  return (
    <>
        {/*------ Fashion Start ------*/}
            <div className="fahion">
                <div className="container">
                    <div className="fashion-area">
                        <div className="fashion-img">
                            <img src="../public/Img/fashion.png" alt="fashion" />
                        </div>
                        <div className="fashion-texts">
                            <h1>Best Fashion Since 2010</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu ornare rhoncus, elementum non viverra. </p>
                        </div>
                            <div className="box">
                                <div className="box-parts">
                                    <div className="part">
                                        <h3>
                                            <CountUp enableScrollSpy end={2010} />
                                        </h3>
                                        <h4>Founded</h4>
                                    </div>
                                    <div className="line-1"></div>
                                    <div className="part">
                                        <h3>
                                            <CountUp enableScrollSpy end={5000}/>+
                                        </h3>
                                        <h4>Product Sold</h4>
                                    </div>
                                    <div className="line-2"></div>
                                    <div className="part">
                                        <h3>
                                            <CountUp enableScrollSpy end={4500} />+
                                        </h3>
                                        <h4>Best Review</h4>
                                    </div>
                                </div>
                            </div>
                    </div>
                </div>
            </div>
        {/*------ Fashion End ------*/}    
    </>
  )
}

export default Fashion