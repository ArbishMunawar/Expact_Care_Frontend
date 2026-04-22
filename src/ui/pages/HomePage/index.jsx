import React from 'react'
import TopBanner from '../../sections/TopBanner'
import HeroSection from '../../sections/HeroSection'
import Navbar from '../../sections/Navbar'
import AboutSection from '../../sections/AboutSection'
import HowItWorksSection from '../../sections/HowItWorksSection'
import TrustedCareSection from '../../sections/TrustedCareSection'
import TestimonialsSection from '../../sections/Testemonial'
import HelpCenterSection from '../../sections/HelpCenterSection'
import FAQSection from '../../sections/FaqSection'
import Footer from '../../components/common/Footer'

const index = () => {
  return (
    <>
    <div className='max-w-[1440px] mx-auto '>
    <TopBanner/>
    <Navbar/>
    <HeroSection/>
    <AboutSection/>
    <HowItWorksSection/>
    <TrustedCareSection/>
    <TestimonialsSection/>
    <FAQSection/>
    <HelpCenterSection/>
    <Footer/>
    </div>
    </>
  )
}

export default index