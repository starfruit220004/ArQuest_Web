import { MapPin, Box, ShieldCheck, FileText, Target, Sparkles } from 'lucide-react'

const FEATURES = [
  { icon: <MapPin size={24} />, title: 'GPS Quest System', desc: 'Real-time geofencing automatically unlocks quests as students move through campus.' },
  { icon: <Box size={24} />, title: 'Augmented Reality', desc: 'Camera-triggered 3D building overlays and info panels anchored to real locations.' },
  { icon: <Target size={24} />, title: 'Sensor Navigation', desc: 'Gyroscope and compass working in tandem for smooth directional guidance.' },
  { icon: <FileText size={24} />, title: 'Learning Modules', desc: 'Location-aware quizzes and flashcards tie campus knowledge to your exact spot.' },
  { icon: <ShieldCheck size={24} />, title: 'Accreditation Ready', desc: 'Full 360° virtual facility walkthroughs for remote facility evaluation.' },
  { icon: <Sparkles size={24} />, title: 'Premium Insights', desc: 'Monitor quest completion and student activity from a unified dashboard.' },
]

export default function Features() {
  return (
    <section id="features" className="py-32 px-[8vw] bg-[#f4f4f7] border-y-4 border-brand/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 reveal">
          <h2 className="text-[clamp(2.5rem,4vw,3.8rem)] font-bold font-['Space_Grotesk'] text-[#1a1a1e] border-b-4 border-brand inline-block pb-4">
            Standard-setting features
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((f, i) => (
            <div key={i} className="group p-10 rounded-[40px] bg-white border-[3px] border-brand hover:bg-white transition-all shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgba(178,24,48,0.2)] hover:-translate-y-2 reveal">
              <div className="w-14 h-14 rounded-2xl bg-brand text-white shadow-lg shadow-brand/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform border border-white/10">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#1a1a1e] group-hover:text-brand transition-colors">{f.title}</h3>
              <p className="text-[0.95rem] text-gray-600 font-bold leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
