export default function CMS() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
      <div className="w-16 h-16 bg-brand/10 rounded-2xl flex items-center justify-center text-brand mb-4">
        <span className="text-2xl font-black italic">!</span>
      </div>
      <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">
        Coming Soon
      </h2>
      <p className="text-gray-500 font-medium max-w-[30ch]">
        The Content Management System is currently under development. 
        Please check back later for updates.
      </p>
    </div>
  )
}
