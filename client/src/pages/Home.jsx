import React from 'react'
import Hero from '../components/Hero'
import FeaturedSection from '../components/FeaturedSection'
import Banner from '../components/Banner'
import Testimonial from '../components/Testimonial'
import Newsletter from '../components/Newslater'
import Offer from '../components/Offer'
import CarVideo from '../components/Carvideo'
import AnimatedBackground from '../components/AnimatedBackground'
const Home = () => {
  return (
   <>
   <AnimatedBackground />
    <Offer />
   <Hero />
   
   <FeaturedSection />
   <CarVideo />
   <Banner />
   <Testimonial />
   <Newsletter />
   </>
  )
}

export default Home
