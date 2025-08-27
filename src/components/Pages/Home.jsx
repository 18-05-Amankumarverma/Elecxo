import React from 'react'
import Categories from '../Categories/Categories'
import Product from '../Product/Product'
import HeadPhoneBanner from '../Banner/HeadPhoneBanner'
import AirDropsBanner from '../Banner/AirDropsBanner'
import BestSelling from '../BestSelling/BestSelling'
import WatchBanner from '../Banner/WatchBanner'
import LandingHome from '../Landing/LandingHome'


const Home = () => {
  return (
    <div>
      <section className='w-full p-5  mb-5 mt-20'>
        <LandingHome />
      </section>
      <section className='w-full p-5 mt-5 mb-5'>
        <Categories />
      </section>
      <section className='w-full p-5 mt-3.5 mb-3.5'>
        <Product />
      </section>
      <section className='w-full p-5 flex gap-2 mt-8 mb-8'>
        <HeadPhoneBanner/>
        <AirDropsBanner/>
      </section> 
      <section className='w-full p-5 mt-8 mb-8'>
        <BestSelling/>
      </section>
      <section className='w-full p-5 mt-8 mb-8 flex justify-between items-center'>
        <WatchBanner/>
      </section>
      
    </div>
  )
}

export default Home
