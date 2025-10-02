import React from 'react'
// ------ Components Import
import Banner from '../Components/Banner/Banner'
import Collections from '../Components/Collections/Collections'
import Fashion from '../Components/Fashion/Fashion'
import Product from '../Components/Product/Product'

const Home = () => {
  return (
    <>
      {/*------ Banner ------*/}
      <Banner />

      {/*------ Collections ------*/}
      <Collections />

      {/*------ Fashion ------*/}
      <Fashion />

      {/*------ Product ------*/}
      <Product />
    </>
  )
}

export default Home