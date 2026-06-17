import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, MapPin, ShieldCheck, Sparkles, Target } from 'lucide-react'

const TYPED_PHRASES = [
  'immersive.',
  'accredited.',
  'intelligent.',
  'gamified.',
  'classy.',
  'elevated.',
]

export default function Hero() {
  const navigate = useNavigate()
  const typedRef = useRef(null)
  const stateRef = useRef({ pi: 0, ci: 0, deleting: false, pausing: false, timer: null })

  useEffect(() => {
    const s = stateRef.current
    const el = typedRef.current
    if (!el) return

    function tick() {
      const phrase = TYPED_PHRASES[s.pi]
      if (s.pausing) {
        s.pausing = false
        s.timer = setTimeout(tick, 2000)
        return
      }

      if (!s.deleting) {
        s.ci++
        el.setAttribute('data-text', phrase.slice(0, s.ci))
        if (s.ci === phrase.length) {
          s.deleting = true
          s.pausing = true
          s.timer = setTimeout(tick, 60)
        } else {
          s.timer = setTimeout(tick, 80)
        }
      } else {
        s.ci--
        el.setAttribute('data-text', phrase.slice(0, s.ci))
        if (s.ci === 0) {
          s.deleting = false
          s.pi = (s.pi + 1) % TYPED_PHRASES.length
          s.timer = setTimeout(tick, 400)
        } else {
          s.timer = setTimeout(tick, 45)
        }
      }
    }

    s.timer = setTimeout(tick, 1000)
    return () => clearTimeout(s.timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center px-[8vw] bg-white overflow-hidden">
     
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand/10 -skew-x-12 z-0" />
      <div className="absolute top-1/4 left-1/4 w-150 h-150 bg-brand/4 rounded-full blur-[120px] z-0" />
      
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-16 items-center w-full z-10 pt-24 lg:pt-0">
        
        <div className="flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.2em] uppercase text-brand bg-brand/5 border border-brand/30 px-4 py-2 rounded-full mb-8 reveal">
            <Sparkles size={14} />
            WMSU Campus · Premium AR Experience
          </div>

          <h1 className="text-[clamp(2.8rem,6vw,5.5rem)] font-bold font-['Space_Grotesk'] leading-[1.05] text-[#1a1a1e] max-w-[12ch] mb-6 reveal">
            The campus,<br />
            <span className="text-brand">
              <span ref={typedRef} className="after:content-[attr(data-text)]" />
              <span className="inline-block w-1 lg:w-1 h-[0.8em] bg-brand ml-2 animate-[blink_0.8s_infinite] align-middle" />
            </span>
          </h1>

          <p className="text-[clamp(1.05rem,1.5vw,1.25rem)] leading-relaxed text-gray-600 max-w-[44ch] mb-10 reveal font-medium">
            Experience the future of campus navigation. Precise GPS, 
            interactive AR building guides, and seamless facilities 
            management for students and professionals.
          </p>

          <div className="flex flex-wrap gap-4 reveal">
            <button 
              onClick={() => navigate('/blank')}
              className="px-10 py-4 rounded-full bg-brand text-white font-black shadow-[0_10px_25px_rgba(178,24,48,0.3)] hover:scale-105 transition-all"
            >
              Launch Platform
            </button>
            <a href="#features" className="px-10 py-4 rounded-full border-2 border-brand/20 text-brand font-bold hover:bg-brand/5 transition-all">
              Explore Features
            </a>
          </div>
        </div>

        {/* 2x2 Feature Card Grid High Visibility Red Borders */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 reveal">
          {[
            { icon: <Box size={24} />, title: "AR Interaction", desc: "High-fidelity 3D building overlays via camera.", color: "from-[#B21830] to-[#ff4d4d]" },
            { icon: <MapPin size={24} />, title: "GPS Geofencing", desc: "Automatic quest triggers based on location.", color: "from-[#B21830] to-[#8E1326]" },
            { icon: <ShieldCheck size={24} />, title: "Accreditation", desc: "Digital facility walkthroughs for evaluators.", color: "from-[#1a1a1e] to-[#4b5563]" },
            { icon: <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center p-1 shadow-sm"><img src="/logo.png" className="w-full h-full object-contain" /></div>, title: "Insights", desc: "Comprehensive tracking of campus activity.", color: "from-[#B21830] to-[#E53E3E]" }
          ].map((item, idx) => (
            <div key={idx} className="h-55 p-8 bg-white border-[3px] border-brand rounded-4xl shadow-[0_15px_40px_rgba(178,24,48,0.04)] hover:shadow-[0_20px_50px_rgba(178,24,48,0.1)] transition-all hover:-translate-y-2 group flex flex-col justify-between overflow-hidden relative">
              <div className={`w-12 h-12 rounded-2xl bg-linear-to-br ${item.color} flex items-center justify-center text-white shadow-lg border border-black/10`}>
                {item.icon}
              </div>
              <div className="relative z-10">
                <h4 className="font-bold text-lg mb-2 text-[#1a1a1e]">{item.title}</h4>
                <p className="text-[11px] text-gray-500 font-bold leading-relaxed">{item.desc}</p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-brand/5 rounded-full blur-2xl group-hover:bg-brand/10 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
