import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const [activeLink, setActiveLink] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['features', 'how', 'mobile']
      const scrollPos = window.scrollY + 100
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveLink(`#${section}`)
          return
        }
      }
      if (window.scrollY < 100) setActiveLink('')
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const getLabel = (id) => {
    if (id === 'features') return 'Features'
    if (id === 'how') return 'How It Works'
    if (id === 'mobile') return 'Mobile'
    return id
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[8vw] py-5 bg-white/80 backdrop-blur-2xl border-b border-brand/10 transition-all">
      <button 
        onClick={() => navigate('/')}
        className="flex items-center gap-3"
      >
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 shadow-sm border border-gray-100">
          <img src="/logo.png" alt="ARQuest Logo" className="w-full h-full object-contain" />
        </div>
        <span className="text-[1.5rem] font-bold tracking-tight text-brand font-['Space_Grotesk']">
          ARQuest
        </span>
      </button>
      <ul className="hidden sm:flex items-center gap-2">
        <li>
          <a 
            href="#" 
            className={`text-sm font-bold px-4 py-2 rounded-lg transition-all border border-transparent hover:bg-brand/5 hover:text-brand ${activeLink === '' ? 'bg-brand/10 text-brand' : 'text-gray-500'}`}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setActiveLink('');
            }}
          >
            Home
          </a>
        </li>
        {['features', 'how', 'mobile'].map((id) => (
          <li key={id}>
            <a 
              href={`#${id}`} 
              className={`text-sm font-bold px-4 py-2 rounded-lg transition-all border border-transparent hover:bg-brand/5 hover:text-brand ${activeLink === `#${id}` ? 'bg-brand/10 text-brand' : 'text-gray-500'}`}
              onClick={() => setActiveLink(`#${id}`)}
            >
              {getLabel(id)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
