import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Target, ChevronLeft, ChevronRight } from 'lucide-react'

const MOBILE_SCREENS = [
  {
    id: 1,
    number: '01',
    title: 'AR Navigation',
    image: '/carousel1.png',
    color: 'bg-brand'
  },
  {
    id: 2,
    number: '02',
    title: 'Smart Campus',
    image: '/carousel2.png',
    color: 'bg-brand'
  },
  {
    id: 3,
    number: '03',
    title: 'Admin Insights',
    image: '/carousel3.png',
    color: 'bg-brand'
  }
]

export default function MobileCarousel() {
  const navigate = useNavigate()
  const [screenIndex, setScreenIndex] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  const nextScreen = useCallback(() => {
    setScreenIndex((prev) => (prev + 1) % MOBILE_SCREENS.length)
  }, [])

  const prevScreen = useCallback(() => {
    setScreenIndex((prev) => (prev - 1 + MOBILE_SCREENS.length) % MOBILE_SCREENS.length)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(nextScreen, 5000)
    return () => clearInterval(timer)
  }, [isPaused, nextScreen])

  return (
    <section id="mobile" className="py-40 px-[8vw] bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        
        <div className="reveal flex flex-col items-start lg:w-1/3">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-black/5 p-1 border border-gray-100">
              <img src="/logo.png" alt="ARQuest Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-[0.7rem] font-black uppercase tracking-[0.2em] text-brand">Official App</span>
          </div>
          <h2 className="text-[clamp(2.5rem,4vw,3.5rem)] font-bold font-['Space_Grotesk'] text-[#1a1a1e] leading-tight mb-8">
            The <span className="text-brand">future</span> in your hand.
          </h2>
          <p className="text-lg text-gray-500 font-medium mb-10">
            Experience Western Mindanao State University in a whole new dimension. 
            Our mobile platform brings the campus to life.
          </p>
          <button 
            onClick={() => navigate('/blank')}
            className="px-10 py-4 rounded-full bg-brand text-white font-black shadow-2xl shadow-brand/30 hover:scale-105 transition-all"
          >
            Get Started Now
          </button>
        </div>

        <div 
          className="relative lg:w-2/3 h-150 flex flex-col items-center justify-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
         
          <button 
            onClick={prevScreen}
            className="absolute left-0 lg:left-10 z-50 p-3 rounded-full bg-white/80 backdrop-blur-md border border-gray-200 text-gray-800 shadow-xl hover:bg-white hover:text-brand transition-all active:scale-90"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Carousel Container */}
          <div className="relative w-full flex items-center justify-center gap-0 perspective-1000">
            {MOBILE_SCREENS.map((screen, idx) => {
              let position = idx - screenIndex;
              if (position < -1) position += MOBILE_SCREENS.length;
              if (position > 1) position -= MOBILE_SCREENS.length;

              const isActive = position === 0;
              const isLeft = position === -1;
              const isRight = position === 1;

              return (
                <div 
                  key={screen.id}
                  onClick={() => setScreenIndex(idx)}
                  className={`absolute transition-all duration-1000 ease-in-out cursor-pointer ${
                    isActive 
                      ? 'z-30 opacity-100 scale-100 translate-x-0' 
                      : isLeft 
                        ? 'z-10 opacity-30 scale-75 -translate-x-48 blur-[3px]' 
                        : isRight 
                          ? 'z-10 opacity-30 scale-75 translate-x-48 blur-[3px]' 
                          : 'z-0 opacity-0 scale-50 pointer-events-none'
                  }`}
                >
                  {/* Phone Frame */}
                  <div className={`relative w-70 h-140 bg-[#0f0f11] rounded-[3rem] border-8 border-[#222224] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col transition-all duration-500 ${isActive ? 'ring-4 ring-brand/20' : ''}`}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#222224] rounded-b-2xl z-50" />
                    
                    {/* Screen Content - Pure Image for CMS readiness */}
                    <div className="flex-1 relative overflow-hidden bg-[#1a1a1c]">
                      <img 
                        src={screen.image} 
                        alt={screen.title}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Number and Logo Overlay */}
                      <div className="absolute top-8 left-8 z-20 flex flex-col items-start gap-2">
                        <div className="text-[3rem] font-black text-white opacity-20 leading-none font-['Space_Grotesk']">
                          {screen.number}
                        </div>
                      </div>

                      {/* Title Overlay for visual interest */}
                      <div className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-black/80 via-black/40 to-transparent">
                        <div className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-3 shadow-lg border border-white/20 p-1`}>
                          <img src="/logo.png" alt="ARQuest Logo" className="w-full h-full object-contain" />
                        </div>
                        <h4 className="text-white font-black text-xl tracking-tight leading-none uppercase italic">{screen.title}</h4>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Controls - Right Arrow */}
          <button 
            onClick={nextScreen}
            className="absolute right-0 lg:right-10 z-50 p-3 rounded-full bg-white/80 backdrop-blur-md border border-gray-200 text-gray-800 shadow-xl hover:bg-white hover:text-brand transition-all active:scale-90"
          >
            <ChevronRight size={24} />
          </button>

          {/* Pagination Dots */}
          <div className="absolute -bottom-10 flex gap-3 z-50">
            {MOBILE_SCREENS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setScreenIndex(idx)}
                className={`h-2 rounded-full transition-all duration-500 ${idx === screenIndex ? 'w-8 bg-brand' : 'w-2 bg-gray-300'}`}
              />
            ))}
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-brand/5 rounded-[100%] blur-[120px] -z-10" />
        </div>

      </div>
    </section>
  )
}
