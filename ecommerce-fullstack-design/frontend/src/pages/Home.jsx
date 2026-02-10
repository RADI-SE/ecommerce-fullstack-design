import React from 'react'
import Navbar from '../components/common/Navbar'
import Header from '../components/common/Header'
import SectionMain from '../components/SectionMain'
import SectionSale from '../components/SectionSale'
function Home() {
  return (
    <div className=''>
    <Header />  
    <Navbar />
    <SectionMain  />
    <SectionSale />
    </div>
  )
}

export default Home