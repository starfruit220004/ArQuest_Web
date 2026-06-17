import { useEffect } from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import Features from './Features'
import HowItWorks from './HowItWorks'
import MobileCarousel from './MobileCarousel'
import Footer from './Footer'

export default function Landing() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.12 })
    reveals.forEach(el => io.observe(el))

    return () => io.disconnect()
  }, [])

  return (
    <div className="landing-body bg-white text-[#1a1a1e] font-sans overflow-x-hidden min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <MobileCarousel />
      <Footer />
    </div>
  )
}
