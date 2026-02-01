const WaveformLoader = () => {
  // Heights for each bar as percentages (from the HTML example)
  const barHeights = ['30%', '60%', '80%', '50%', '70%', '40%', '90%', '60%', '35%'];
  
  return (
    <div className="w-[80px] h-[80px] mx-auto animate-float">
      <div className="flex items-end justify-center gap-1 h-full">
        {barHeights.map((height, i) => (
          <div
            key={i}
            className="
              w-[6px]
              bg-gradient-to-t from-emerald-400 to-emerald-300
              rounded-[3px]
              shadow-[0_0_10px_rgba(0,255,170,0.3)]
              animate-wave
            "
            style={{ 
              height,
              animationDelay: `${i * 0.1}s` 
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default WaveformLoader;