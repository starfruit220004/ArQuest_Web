export default function Footer() {
  return (
    <footer className="py-6 px-[8vw] bg-[#1a1a1e] text-white border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
        
        <div className="flex items-center gap-6">
          <div className="text-[1.5rem] font-bold tracking-tighter text-brand font-['Space_Grotesk']">
            ARQuest<span className="text-white">.</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-white/10" />
          <p className="text-[0.65rem] text-gray-500 font-black uppercase tracking-[0.2em]">
            WMSU Campus AR Infrastructure
          </p>
        </div>

        <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-brand/20" />

        <div className="flex items-center gap-8 text-[0.6rem] font-black uppercase tracking-[0.3em] text-gray-500">
          <span className="hover:text-brand cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-brand cursor-pointer transition-colors">Terms</span>
          <div className="w-1 h-1 rounded-full bg-white/10" />
          <span className="text-white/20 tracking-widest">&copy; {new Date().getFullYear()}</span>
        </div>

      </div>
    </footer>
  )
}
