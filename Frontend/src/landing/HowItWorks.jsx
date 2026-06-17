export default function HowItWorks() {
  return (
    <section id="how" className="py-32 px-[8vw] bg-[#fff5f6] border-b-4 border-brand/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 reveal">
          <h2 className="text-[clamp(2.5rem,4vw,3.8rem)] font-bold font-['Space_Grotesk'] text-[#1a1a1e] border-b-4 border-brand inline-block pb-4 uppercase tracking-wider">
            Workflow
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {[
            { num: '01', title: 'Sign In', desc: 'Secure role-based access for students and admins.' },
            { num: '02', title: 'Unlock', desc: 'GPS and QR automatically trigger building quests.' },
            { num: '03', title: 'Track', desc: 'Capture insights and data in high fidelity.' }
          ].map((s, i) => (
            <div key={i} className="relative p-10 bg-white border-[3px] border-brand rounded-4xl hover:scale-105 transition-all shadow-[0_20px_50px_rgba(178,24,48,0.05)] reveal group">
              <div className="text-[6rem] font-black text-brand/10 leading-none -mb-10 font-['Space_Grotesk'] group-hover:text-brand/20 transition-colors">
                {s.num}
              </div>
              <h3 className="text-2xl font-bold text-[#1a1a1e] mb-4 relative z-10">{s.title}</h3>
              <p className="text-gray-500 text-[1.05rem] font-medium leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
