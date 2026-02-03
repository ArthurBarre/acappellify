const HowItWorks = () => (
  <div className="grid md:grid-cols-3 grid-cols-1 gap-12 mt-16 max-w-[1100px] mx-auto">
    <div className="flex flex-col items-center space-y-6 text-center">
      <div className="w-16 h-16 bg-stone-950 border-2 border-emerald-400/20 flex justify-center items-center text-4xl font-black text-emerald-400 rounded-2xl shadow-[0_0_40px_rgba(0,255,170,0.15)]">
        1
      </div>
      <h3 className="text-2xl font-bold">Upload your audio</h3>
      <p className="text-base text-gray-400 leading-relaxed">
        Choose any song from your computer. We support all major audio formats.
      </p>
    </div>
    
    <div className="flex flex-col items-center space-y-6 text-center">
      <div className="w-16 h-16 bg-stone-950 border-2 border-emerald-400/20 flex justify-center items-center text-4xl font-black text-emerald-400 rounded-2xl shadow-[0_0_40px_rgba(0,255,170,0.15)]">
        2
      </div>
      <h3 className="text-2xl font-bold">AI separation</h3>
      <p className="text-base text-gray-400 leading-relaxed">
        Acappellify analyzes the track and splits vocals and instrumental using advanced AI.
      </p>
    </div>
    
    <div className="flex flex-col items-center space-y-6 text-center">
      <div className="w-16 h-16 bg-stone-950 border-2 border-emerald-400/20 flex justify-center items-center text-4xl font-black text-emerald-400 rounded-2xl shadow-[0_0_40px_rgba(0,255,170,0.15)]">
        3
      </div>
      <h3 className="text-2xl font-bold">Listen & download</h3>
      <p className="text-base text-gray-400 leading-relaxed">
        Preview the results and download your high-quality separated files.
      </p>
    </div>
  </div>
)

export default HowItWorks;